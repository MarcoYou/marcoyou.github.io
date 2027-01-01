# 페이지에 쓰인 한글만 남긴 글꼴 조각을 만든다: python3 tools/font.py <SUIT 가변 글꼴 원본>
# SUIT는 이름 사용이 제한된 글꼴이라 조각의 안쪽 이름을 MarcoHangul로 바꾼다 (assets/notices.txt)
import re,sys
from pathlib import Path
from fontTools.subset import Options,Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
root=Path(__file__).resolve().parent.parent
text=''.join(f.read_text('utf8') for f in [root/'content/site.json',root/'tools/build.mjs',*sorted((root/'content/pages').glob('*.mjs')),*(root/'content').glob('cv.json')])
chars=sorted(set(re.findall(r'[\u00b7\u3000-\u303f\u3130-\u318f\uac00-\ud7a3]',text)))
font=TTFont(sys.argv[1],recalcTimestamp=False) # 글자가 같으면 파일도 같아야 주소 뒤의 표시와 이력서가 괜히 바뀌지 않는다
o=Options();o.flavor='woff2';o.layout_features=['*'];s=Subsetter(o);s.populate(text=''.join(chars));s.subset(font)
font=instantiateVariableFont(font,{'wght':(400,800)})
for r in list(font['name'].names):
    if r.nameID in(1,16):font['name'].setName('MarcoHangul Gallery',r.nameID,r.platformID,r.platEncID,r.langID)
    elif r.nameID in(4,18,21):font['name'].setName('MarcoHangul Gallery',r.nameID,r.platformID,r.platEncID,r.langID)
    elif r.nameID in(3,6,25):font['name'].setName('MarcoHangulGallery',r.nameID,r.platformID,r.platEncID,r.langID)
font.flavor='woff2';font.save(root/'assets/gallery-ko.woff2')
(root/'content/glyphs.txt').write_text(''.join(chars)+'\n','utf8')
print(len(chars),'자',(root/'assets/gallery-ko.woff2').stat().st_size,'바이트')
