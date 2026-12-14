"""Zmenší velkou PDF prezentaci (převede snímky na obrázky 1920 px). Použití: python3 tools/zmensi_pdf.py vstup.pdf vystup.pdf"""
import sys, pypdfium2 as pdfium
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
pdf=pdfium.PdfDocument(src)
imgs=[]
for p in pdf:
    w,h=p.get_size()
    sc=1920/w
    imgs.append(p.render(scale=sc).to_pil().convert('RGB'))
imgs[0].save(dst,save_all=True,append_images=imgs[1:],quality=82,resolution=96*1)
