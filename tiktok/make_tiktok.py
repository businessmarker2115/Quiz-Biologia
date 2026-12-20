from PIL import Image, ImageDraw, ImageFont
import math, os
W,H,FPS,DUR=720,1280,30,26
out=os.path.expanduser('~/workspace/your_files/zielnik-tiktok')
os.makedirs(out,exist_ok=True)
frames=os.path.join(out,'frames'); os.makedirs(frames,exist_ok=True)
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
R='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def f(s,b=True): return ImageFont.truetype(B if b else R,s)
tosia=Image.open(os.path.expanduser('~/workspace/zielnik-maturzysty/public/tosia.webp')).convert('RGB')
def wrap(d,text,font,maxw):
    words=text.split(); lines=[]; cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=font)<=maxw: cur=t
        else: lines.append(cur); cur=w
    if cur: lines.append(cur)
    return lines
def center(d,y,text,font,fill,maxw=640,lh=1.15):
    for line in wrap(d,text,font,maxw):
        w=d.textlength(line,font=font); d.text(((W-w)/2,y),line,font=font,fill=fill); y+=font.size*lh
    return y
def card(d,y,text,fill=(248,249,235),txt=(23,59,42),h=92):
    d.rounded_rectangle([60,y,660,y+h],24,fill=fill)
    center(d,y+22,text,f(38),txt,560)
for i in range(FPS*DUR):
    t=i/FPS
    img=Image.new('RGB',(W,H),(23,59,42)); d=ImageDraw.Draw(img)
    # grid + leaves dots moving
    for x in range(0,W,60): d.line([(x,0),(x,H)],fill=(35,88,60))
    for y in range(0,H,60): d.line([(0,y),(W,y)],fill=(35,88,60))
    for k in range(14):
        x=(k*97+t*30)%W; y=(k*173+t*55)%H
        d.ellipse([x,y,x+14,y+8],fill=(115,147,110))
    # leaf badge
    bob=int(math.sin(t*3)*8)
    d.ellipse([520,1020+bob,660,1160+bob],fill=(222,238,167))
    center(d,1065+bob,'🌿',f(64),(23,59,42),200)
    center(d,46,'ZIELNIK MATURZYSTY',f(30),(222,238,167))
    if t<3.5:
        s=1+0.04*math.sin(t*6)
        center(d,170,'90%',f(int(90*s)),(248,249,235))
        center(d,300,'MATURZYSTÓW',f(int(58*s)),(248,249,235))
        center(d,400,'ŹLE ODPOWIADA',f(int(58*s)),(222,238,167))
        center(d,500,'NA TO PYTANIE',f(int(58*s)),(248,249,235))
        center(d,620,'Biologia • matura',f(40,False),(207,220,188))
    elif t<16:
        center(d,150,'Które organellum produkuje większość ATP?',f(52),(248,249,235))
        opts=['A  Rybosom','B  Mitochondrium','C  Aparat Golgiego','D  Lizosom']
        for j,o in enumerate(opts):
            y=430+j*125
            if t>5+j*1.6: card(d,y,o)
        if t>11: center(d,960,'Masz 5 sekund… '+str(max(0,16-int(t))),f(42),(222,238,167),420)
    elif t<21.5:
        center(d,180,'ODPOWIEDŹ: B',f(72),(222,238,167))
        card(d,340,'B  Mitochondrium',fill=(222,238,167),h=110)
        center(d,540,'To w mitochondriach zachodzi oddychanie tlenowe i powstaje większość ATP.',f(42,False),(248,249,235),600)
        center(d,820,'Pułapka: rybosom robi białka, nie energię.',f(36),(207,220,188),560)
    else:
        center(d,170,'316 PYTAŃ',f(76),(248,249,235))
        center(d,280,'z biologii na maturę',f(48,False),(222,238,167))
        card(d,430,'Pierwszy dział ZA DARMO',fill=(222,238,167),h=110)
        center(d,620,'Link w bio',f(58),(248,249,235))
        center(d,720,'quiz-biologia.vercel.app',f(36),(207,220,188))
        center(d,850,'Pełny dostęp 49 zł',f(44),(222,238,167),500)
    # progress bar
    d.rectangle([0,H-14,W*t/DUR,H],fill=(222,238,167))
    img.save(f'{frames}/{i:04d}.png')
print('frames done')
