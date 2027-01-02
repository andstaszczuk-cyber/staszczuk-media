import sys,glob
from PIL import Image
ks=sys.argv[2:];S=Image.new('RGB',(2*5*206+20,((len(ks)+1)//2)*256),'#888')
for i,k in enumerate(ks):
    for x in range(5): S.paste(Image.open(f'/home/claude/staszczuk-media/v2/{k}/{x+1}.png').convert('RGB').resize((200,250)),((i%2)*1040+x*206,(i//2)*256))
S.save(sys.argv[1])
