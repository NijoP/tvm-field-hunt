"""Build brochure/index.html: one self-contained file with the logo and QR codes inlined."""
import base64, io, pathlib, re
import qrcode, qrcode.image.svg

B = pathlib.Path(__file__).resolve().parent.parent / "brochure"

def qr(url):
    img = qrcode.make(url, image_factory=qrcode.image.svg.SvgPathImage, border=1)
    buf = io.BytesIO(); img.save(buf)
    svg = buf.getvalue().decode("utf-8")
    return re.sub(r"^<\?xml[^>]*\?>\s*", "", svg)

html = (B / "brochure.src.html").read_text(encoding="utf-8")
logo = "data:image/jpeg;base64," + base64.b64encode((B / "tusk-logo.jpg").read_bytes()).decode()
html = (html.replace("{{LOGO}}", logo)
            .replace("{{QR_SITE}}", qr("https://www.tuskinnovations.in/"))
            .replace("{{QR_LI}}", qr("https://www.linkedin.com/in/nijo-p-4a3603181/")))
assert "{{" not in html
(B / "index.html").write_text(html, encoding="utf-8")
print("brochure built", len(html))
