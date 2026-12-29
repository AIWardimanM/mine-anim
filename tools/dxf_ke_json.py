"""python tools/dxf_ke_json.py gambar.dxf garis.json  (polyline per layer; salin ke line/polygon di project.json)"""
import sys,json,ezdxf
out={}
for e in ezdxf.readfile(sys.argv[1]).modelspace().query('LWPOLYLINE POLYLINE'):
    pts=[(p[0],p[1]) for p in e.get_points()] if e.dxftype()=='LWPOLYLINE' else [(v.dxf.location.x,v.dxf.location.y) for v in e.vertices]
    out.setdefault(e.dxf.layer,[]).append(pts)
json.dump(out,open(sys.argv[2],'w'))
print({k:len(v) for k,v in out.items()})
