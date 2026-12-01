# Arma los dos dossiers de Koreia a partir de las mesas exportadas de Figma.
from PIL import Image
import os
S='/home/claude/portfolio/originals/ko4/'
def make(book, files):
    out=f'public/img/books/{book}/'; os.makedirs(out,exist_ok=True)
    p=0
    for v,f in enumerate(files):
        im=Image.open(S+f).convert('RGB')
        im.save(f'{out}s{v}.webp',quality=86,method=6)
        halves=[im] if v in (0,len(files)-1) else [im.crop((0,0,im.width//2,im.height)),im.crop((im.width//2,0,im.width,im.height))]
        for h in halves:
            h.resize((1000,1414),Image.LANCZOS).save(f'{out}p{p:02d}.webp',quality=86,method=6); p+=1
    print(book,p)
make('koreia-grupal',[f'g{i:02d}.webp' for i in range(15)])
make('koreia-ari',[f'a{i}.webp' for i in range(7)])
