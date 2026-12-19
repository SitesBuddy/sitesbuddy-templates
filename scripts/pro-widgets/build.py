import json,os,shutil
from PIL import Image,ImageChops
exec(open('/home/user/protools/picks.py').read())
R='/home/user/sitesbuddy-templates'
old=json.load(open(R+'/widgets.json'))
for w in old: shutil.rmtree(R+'/widgets/'+w['id'],ignore_errors=True)
BG='#f3f4f6'
out=[]
for src,pre,id_,name,wt,cat,desc,tags in P:
  d=R+'/widgets/'+id_; os.makedirs(d,exist_ok=True)
  shutil.copy(f'out/{src}__{pre}.html',d+'/base.html')
  im=Image.open(f'shots/{src}__{pre}.png').convert('RGB')
  diff=ImageChops.difference(im,Image.new('RGB',im.size,'white')).convert('L').point(lambda v:255 if v>8 else 0)
  bb=diff.getbbox() or (0,0)+im.size
  im=im.crop(bb)
  W,H=800,500; mw,mh=int(W*.86),int(H*.74)
  s=min(mw/im.width,mh/im.height,1.6); im=im.resize((max(1,int(im.width*s)),max(1,int(im.height*s))),Image.LANCZOS)
  c=Image.new('RGB',(W,H),BG); c.paste(im,((W-im.width)//2,(H-im.height)//2)); c.save(d+'/thumbnail.webp',quality=86,method=6)
  out.append({"id":id_,"name":name,"widget_type":wt,"category":cat,"description":desc,"version":"2.0.0","tags":tags.split(),"source":"sitesbuddy-pro/"+src+("" if pre=="default" else "#"+pre),"thumbnail":f"widgets/{id_}/thumbnail.webp","html":f"widgets/{id_}/base.html","thumbnail_bg":BG})
json.dump(out,open(R+'/widgets.json','w'),indent=2,ensure_ascii=False); open(R+'/widgets.json','a').write('\n')
print(len(out))
