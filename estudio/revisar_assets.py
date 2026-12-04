#!/usr/bin/env python3
"""Comprobación técnica de assets de Atlas Academy (la usan el artista antes de entregar y el designer al revisar).

Uso:  python3 estudio/revisar_assets.py assets/atlas-happy-santa-blue.png assets/video/atlas-rest-santa-blue.mp4 ...
Sale con código 1 si algún archivo falla. Comprueba lo medible; el estilo lo revisa el designer mirando las imágenes.

Reglas:
- Nombres: atlas-<pose>[-<gorro>[-<color>]].png|jpg, hats/<gorro>[-<color>].png, video/atlas-<pose>[-<gorro>[-<color>]].mp4,
  ropa/<prenda>.png (dibujo suelto), ropa/atlas-<pose>-<prenda>.png (capa, mismo lienzo que Atlas con gorro), ui/<icono>.png
- PNG: RGBA con fondo transparente (las cuatro esquinas con alfa 0).
- Mismo tamaño que las variantes con gorro ya existentes de esa pose (atlas-sitting-*: 405x800).
- Videos: H.264, 24 fps, fondo blanco puro, tamaño = original + 160 px de alto si lleva gorro.
"""
import colorsys, glob, json, os, re, subprocess, sys, warnings

warnings.filterwarnings("ignore", category=DeprecationWarning)
from collections import Counter

try:
    from PIL import Image
except ImportError:
    sys.exit("Falta Pillow: pip install pillow")

COLORS = {"red", "orange", "yellow", "green", "lightblue", "blue", "purple", "pink"}
VIDEO_BASE = {"rest": (540, 400), "celebrate": (490, 520), "sad": (494, 400)}
FIXED = {"sitting": (405, 800)}
NAME = re.compile(r"^atlas-([a-z]+(?:-(?:start|end))?)(?:-([a-z]+(?:-blue)?))?(?:-([a-z]+))?\.(png|jpg|mp4)$")


def split_name(fname):
    m = NAME.match(fname)
    if not m:
        return None
    return m.groups()  # pose, gorro, color, extensión


def family_size(path, pose, hat):
    """Most common size among existing hatted variants of the same pose (excluding this file)."""
    folder = os.path.dirname(path) or "."
    if os.path.basename(folder) == "ropa":  # clothing layers: same canvas as Atlas with a hat in assets/
        folder = os.path.dirname(folder) or "."
    ext = os.path.splitext(path)[1]
    sizes = Counter()
    for f in glob.glob(os.path.join(folder, f"atlas-{pose}-*{ext}")):
        if os.path.abspath(f) == os.path.abspath(path):
            continue
        rest = os.path.basename(f)[len(f"atlas-{pose}-"):]
        if rest.startswith(("start", "end")) and not pose.endswith(("start", "end")):
            continue  # atlas-celebrate-start-* is another pose
        try:
            sizes[Image.open(f).size] += 1
        except Exception:
            pass
    return sizes.most_common(1)[0][0] if sizes else None


def check_image(path, problems, info):
    im = Image.open(path)
    info.append(f"{im.size[0]}x{im.size[1]} {im.mode}")
    fname = os.path.basename(path)
    sub = os.path.basename(os.path.dirname(path))
    in_hats = sub == "hats"
    loose = sub in ("ropa", "ui") and not fname.startswith("atlas-")  # loose drawing: wardrobe garment or UI icon
    if path.endswith(".png"):
        if im.mode != "RGBA":
            problems.append(f"PNG sin canal alfa ({im.mode}); debe ser RGBA con fondo transparente")
        else:
            w, h = im.size
            a = im.getchannel("A")
            corners = [a.getpixel(p) for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]]
            if any(c > 0 for c in corners):
                problems.append(f"fondo no transparente en las esquinas (alfa {corners})")
            # saturación media de los píxeles opacos de color (orientativa, para gorros)
            if in_hats or loose:
                px = [p for p in im.convert("RGBA").resize((min(w, 120), min(h, 120))).getdata() if p[3] > 200]
                sats = [colorsys.rgb_to_hsv(r / 255, g / 255, b / 255) for r, g, b, _ in px]
                col = [s for _, s, v in sats if v > 0.25 and s > 0.15]
                if col:
                    info.append(f"saturación media {sum(col) / len(col):.2f}")
    if in_hats or loose:
        if not re.match(r"^[a-z]+(-[a-z]+)?\.png$", fname):
            problems.append(f"nombre no sigue {sub}/<id>[-<color>].png")
        if sub == "ui" and fname == "galleta.png" and im.size != (128, 128):
            problems.append(f"tamaño {im.size[0]}x{im.size[1]}, la galleta debe ser 128x128")
        return
    if fname.startswith("icon-"):
        return
    parts = split_name(fname)
    if not parts:
        problems.append("nombre no sigue atlas-<pose>[-<gorro>[-<color>]].png|jpg")
        return
    pose, hat, color, _ = parts
    want = FIXED.get(pose) if hat else None
    want = want or (family_size(path, pose, hat) if hat else None)
    if want and im.size != want:
        problems.append(f"tamaño {im.size[0]}x{im.size[1]}, se esperaba {want[0]}x{want[1]} como las demás variantes de «{pose}»")


def check_video(path, problems, info):
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                              "stream=codec_name,width,height,r_frame_rate,pix_fmt,nb_frames", "-of", "json", path],
                             capture_output=True, text=True, check=True).stdout
    except (FileNotFoundError, subprocess.CalledProcessError) as e:
        problems.append(f"no se pudo leer con ffprobe ({e})")
        return
    s = json.loads(out)["streams"][0]
    num, den = map(int, s["r_frame_rate"].split("/"))
    fps = num / den
    info.append(f"{s['width']}x{s['height']} {s['codec_name']} {s.get('pix_fmt')} {fps:g}fps {s.get('nb_frames')} cuadros")
    if s["codec_name"] != "h264":
        problems.append(f"códec {s['codec_name']}, debe ser h264")
    if s.get("pix_fmt") != "yuv420p":
        problems.append(f"pix_fmt {s.get('pix_fmt')}, debe ser yuv420p")
    if abs(fps - 24) > 0.01:
        problems.append(f"{fps:g} fps, deben ser 24")
    parts = split_name(os.path.basename(path))
    if not parts:
        problems.append("nombre no sigue video/atlas-<pose>[-<gorro>[-<color>]].mp4")
        return
    pose, hat, _, _ = parts
    if pose in VIDEO_BASE:
        w, h = VIDEO_BASE[pose]
        want = (w, h + 160) if hat else (w, h)
        if (s["width"], s["height"]) != want:
            problems.append(f"tamaño {s['width']}x{s['height']}, se esperaba {want[0]}x{want[1]}")
    # fondo blanco puro en las esquinas del primer cuadro, decodificado con precisión
    try:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-frames:v", "1", "-sws_flags",
                              "accurate_rnd+full_chroma_int", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                             capture_output=True, check=True).stdout
        W, H = s["width"], s["height"]
        img = Image.frombytes("RGB", (W, H), raw)
        corners = [img.getpixel(p) for p in [(2, 2), (W - 3, 2), (2, H - 3), (W - 3, H - 3)]]
        if any(min(c) < 250 for c in corners):
            problems.append(f"fondo no blanco en las esquinas del primer cuadro {corners}")
    except Exception as e:
        info.append(f"(no se pudo medir el fondo: {e})")


def main(paths):
    if not paths:
        sys.exit(__doc__)
    failed = 0
    for p in paths:
        problems, info = [], []
        if not os.path.exists(p):
            problems.append("no existe")
        elif p.endswith(".mp4"):
            check_video(p, problems, info)
        elif p.endswith((".png", ".jpg")):
            check_image(p, problems, info)
        else:
            problems.append("tipo de archivo no previsto")
        mark = "FALLA" if problems else "OK   "
        print(f"{mark} {p}  [{'; '.join(info)}]")
        for x in problems:
            print(f"       - {x}")
        failed += bool(problems)
    print(f"\n{len(paths) - failed}/{len(paths)} correctos")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main(sys.argv[1:])
