import sys,glob
from PIL import Image, ImageDraw
fs=sorted(glob.glob('t*.jpg'),key=lambda f:float(f[1:-4])); out=sys.argv[1]; per=int(sys.argv[2]) if len(sys.argv)>2 else 20
for k in range(0,len(fs),per):
    part=fs[k:k+per]; W,H=192,341; cols=10; rows=(len(part)+cols-1)//cols
    s=Image.new('RGB',(W*cols,H*rows))
    for i,f in enumerate(part):
        im=Image.open(f).resize((W,H)); ImageDraw.Draw(im).text((4,H-14),f[1:-4],fill=(0,255,0)); s.paste(im,((i%cols)*W,(i//cols)*H))
    s.save(f'{out}{k//per}.jpg')
