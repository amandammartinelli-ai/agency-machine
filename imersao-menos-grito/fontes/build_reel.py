import sys
src,out=sys.argv[1],sys.argv[2]
open(out,'w').write(open(src).read().replace('<!--END-->',open('endcard.html').read()))
