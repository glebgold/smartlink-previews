var Og=Object.defineProperty;var Bg=(i,t,e)=>t in i?Og(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Sf=(i,t,e)=>Bg(i,typeof t!="symbol"?t+"":t,e);async function zg(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:_}=await import("node:module");var a=_(import.meta.url)}var o=!1;e.setup=function(){if(o)return;o=!0,e.initTBB();function _(L,O,st=(vt=>vt)){if(O)for(let vt of O)L.push_back(st(vt));return L}function v(L=0){return typeof L!="object"&&(L={segments:L}),{...e._DefaultCircularQuality(),...L}}e.segmentsFor=function(L,O){return e._SegmentsFor(v(O),L)},e.forDivisions=function(L,O){return e._ForDivisions(L,O)};function A(L,O=(st=>st)){let st=[],vt=L.size();for(let Pt=0;Pt<vt;Pt++)st.push(O(L.get(Pt)));return st}function P(L,O,st){let vt={failed:!1,failure:void 0},Pt=xf(L(vt),O),$t;try{$t=st(Pt)}finally{yf(Pt)}if(vt.failed)throw $t.delete(),vt.failure;return $t}function F(L){return L._IsEmpty()?L.status():"NoError"}function G(L){let O=F(L);if(O!=="NoError")throw new e.ManifoldError(O)}function Z(L){for(let O of L){let st=F(O);if(st!=="NoError"){for(let vt of L)vt.delete();throw new e.ManifoldError(st)}}return L}function H(L){return Z([L])[0]}function lt(L){return typeof L?.[0]=="number"||typeof L?.x=="number"}function dt(L){let O=Array.isArray(L)?L:[...L];if(O.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};lt(O[0])&&(O=[O]);let st=O.length,vt=0,Pt=O!==L;for(let nn=0;nn<st;nn++){let Kn=O[nn];Array.isArray(Kn)||(Pt||(O=O.slice(),Pt=!0),Kn=[...Kn],O[nn]=Kn),vt+=Kn.length}let $t=new Float64Array(vt*2),Te=new Uint32Array(st+1),pe=0,Ge=0;for(let nn=0;nn<st;nn++){let Kn=O[nn],Je=Kn.length;for(let Ks=0;Ks<Je;Ks++){let Qs=Kn[Ks];Array.isArray(Qs)?($t[pe++]=Qs[0],$t[pe++]=Qs[1]):($t[pe++]=Qs.x,$t[pe++]=Qs.y)}Ge+=Je,Te[nn+1]=Ge}return{points:$t,offsets:Te}}function _t(L){return L[0]instanceof Array?{x:L[0][0],y:L[0][1]}:typeof L[0]=="number"?{x:L[0],y:L[1]??0}:L[0]}function Mt(L){return L[0]instanceof Array?{x:L[0][0],y:L[0][1],z:L[0][2]}:typeof L[0]=="number"?{x:L[0],y:L[1]??0,z:L[2]??0}:L[0]}function Bt(L){if(L==="Square")return 0;if(L==="Round")return 1;if(L==="Miter")return 2;if(L==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function zt(L,O){if(L.length!==O)throw new TypeError(`Expected matrix with ${O} elements`)}let Ht=e.CrossSection;function Kt(L,O){if(L instanceof Ht)return O(L);let st=new e.CrossSection(L);try{return O(st)}finally{st.delete()}}e.CrossSection.prototype.translate=function(...L){return this._Translate(_t(L))},e.CrossSection.prototype.scale=function(L){return typeof L=="number"?this._Scale({x:L,y:L}):this._Scale(_t([L]))},e.CrossSection.prototype.transform=function(L){return zt(L,9),this._Transform(L)},e.CrossSection.prototype.mirror=function(L){return this._Mirror(_t([L]))},e.CrossSection.prototype.warp=function(L){return P(O=>function(st){if(!O.failed)try{let vt=ye(st,"double"),Pt=ye(st+8,"double"),$t=[vt,Pt];L($t),Ze(st,$t[0],"double"),Ze(st+8,$t[1],"double")}catch(vt){O.failed=!0,O.failure=vt}},"vi",O=>this._Warp(O))},e.CrossSection.prototype.warpBatch=function(L){return P(O=>function(st,vt){if(!O.failed)try{let Pt=e.HEAPF64??K;if(!Pt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let $t=new Float64Array(Pt.buffer,st,vt*2).slice();L($t,vt);let Te=e.HEAPF64??K;new Float64Array(Te.buffer,st,vt*2).set($t)}catch(Pt){O.failed=!0,O.failure=Pt}},"vii",O=>this._WarpBatch(O))},e.CrossSection.prototype.decompose=function(){let L=this._Decompose(),O=A(L);return L.delete(),O},e.CrossSection.prototype.bounds=function(){let L=this._Bounds();return{min:["x","y"].map(O=>L.min[O]),max:["x","y"].map(O=>L.max[O])}},e.CrossSection.prototype.windingNumber=function(L){let O=new e.Vector_vec2;for(let Pt of L)O.push_back(_t([Pt]));let st=this._WindingNumber(O);O.delete();let vt=A(st);return st.delete(),vt},e.CrossSection.prototype.offset=function(L,O="Round",st=2,vt=0){return this._Offset(L,Bt(O),st,v(vt))},e.CrossSection.prototype.simplify=function(L=0){return this._Simplify(L)},e.CrossSection.prototype.extrude=function(L,O=0,st=0,vt=[1,1],Pt=!1){typeof vt=="number"&&(vt=[vt,vt]),vt=_t([vt]);let $t=this._ToPolygons(),Te=e._Extrude($t,L,O,st,vt);$t.delete();let pe=H(Te);if(!Pt)return pe;let Ge=pe._Translate({x:0,y:0,z:-L/2});return pe.delete(),Ge},e.CrossSection.prototype.revolve=function(L=0,O=360){let st=this._ToPolygons(),vt=e._Revolve(st,v(L),O);return st.delete(),H(vt)},e.CrossSection.prototype.add=function(L){return Kt(L,O=>this._add(O))},e.CrossSection.prototype.subtract=function(L){return Kt(L,O=>this._subtract(O))},e.CrossSection.prototype.intersect=function(L){return Kt(L,O=>this._intersect(O))},e.CrossSection.prototype.toPolygons=function(){let{points:L,offsets:O}=this._ToPolygonsPacked(),st=O.length-1,vt=new Array(st);for(let Pt=0;Pt<st;Pt++){let $t=O[Pt],Te=O[Pt+1],pe=new Array(Te-$t);for(let Ge=$t,nn=0;Ge<Te;Ge++,nn++)pe[nn]=[L[Ge*2],L[Ge*2+1]];vt[Pt]=pe}return vt},e.Manifold.prototype.warp=function(L){let O=P(st=>function(vt){if(!st.failed)try{let Pt=ye(vt,"double"),$t=ye(vt+8,"double"),Te=ye(vt+16,"double"),pe=[Pt,$t,Te];L(pe),Ze(vt,pe[0],"double"),Ze(vt+8,pe[1],"double"),Ze(vt+16,pe[2],"double")}catch(Pt){st.failed=!0,st.failure=Pt}},"vi",st=>this._Warp(st));return H(O)},e.Manifold.prototype.warpBatch=function(L){let O=P(st=>function(vt,Pt){if(!st.failed)try{let $t=e.HEAPF64??K;if(!$t)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Te=new Float64Array($t.buffer,vt,Pt*3).slice();L(Te,Pt);let pe=e.HEAPF64??K;new Float64Array(pe.buffer,vt,Pt*3).set(Te)}catch($t){st.failed=!0,st.failure=$t}},"vii",st=>this._WarpBatch(st));return H(O)};for(let L of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let O=e.Manifold.prototype["_"+L[0].toUpperCase()+L.slice(1)];e.Manifold.prototype[L]=function(...st){return H(O.apply(this,st))}}e.Manifold.prototype.asOriginal=function(L=-1){return H(this._AsOriginal(L))};for(let L of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let O=e.Manifold.prototype["_"+L[0].toUpperCase()+L.slice(1)];e.Manifold.prototype[L]=function(...st){return G(this),O.apply(this,st)}}e.Manifold.prototype.getPrecision=function(){let L=this._GetPrecision();return G(this),L},e.Manifold.prototype.minGap=function(L,O){return G(this),G(L),this._MinGap(L,O)},e.Manifold.prototype.calculateNormals=function(L=52.5){return H(this._CalculateNormals(L))},e.Manifold.prototype.smoothByNormals=function(){return H(this._SmoothByNormals())},e.Manifold.prototype.setProperties=function(L,O){let st=this._NumProp(),vt=P(Pt=>function($t,Te,pe){if(!Pt.failed)try{let Ge=[];for(let Je=0;Je<L;++Je)Ge[Je]=ye($t+8*Je,"double");let nn=[];for(let Je=0;Je<3;++Je)nn[Je]=ye(Te+8*Je,"double");let Kn=[];for(let Je=0;Je<st;++Je)Kn[Je]=ye(pe+8*Je,"double");O(Ge,nn,Kn);for(let Je=0;Je<L;++Je)Ze($t+8*Je,Ge[Je],"double")}catch(Ge){Pt.failed=!0,Pt.failure=Ge}},"viii",Pt=>this._SetProperties(L,Pt));return H(vt)},e.Manifold.prototype.translate=function(...L){return this._Translate(Mt(L))},e.Manifold.prototype.rotate=function(L,O,st){return Array.isArray(L)?this._Rotate(...L):this._Rotate(L,O??0,st??0)},e.Manifold.prototype.scale=function(L){return typeof L=="number"?this._Scale({x:L,y:L,z:L}):this._Scale(Mt([L]))},e.Manifold.prototype.transform=function(L){return zt(L,16),this._Transform(L)},e.Manifold.prototype.mirror=function(L){return this._Mirror(Mt([L]))},e.Manifold.prototype.trimByPlane=function(L,O=0){return this._TrimByPlane(Mt([L]),O)},e.Manifold.prototype.slice=function(L=0){G(this);let O=this._Slice(L),st=new Ht(O);return O.delete(),st},e.Manifold.prototype.project=function(){G(this);let L=this._Project(),O=new Ht(L);return L.delete(),O},e.Manifold.prototype.windingNumber=function(L){G(this);let O=new e.Vector_vec3;for(let Pt of L)O.push_back(Mt([Pt]));let st=this._WindingNumber(O);O.delete();let vt=A(st);return st.delete(),vt},e.Manifold.prototype.rayCast=function(L,O){G(this);let st=this._RayCast(Mt([L]),Mt([O])),vt=A(st,Pt=>({originalID:Pt.originalID,faceID:Pt.faceID,distance:Pt.distance,position:["x","y","z"].map($t=>Pt.position[$t]),normal:["x","y","z"].map($t=>Pt.normal[$t]),crossing:Pt.crossing}));return st.delete(),vt},e.Manifold.prototype.split=function(L){let O=this._Split(L),st=A(O);return O.delete(),Z(st)},e.Manifold.prototype.splitByPlane=function(L,O=0){let st=this._SplitByPlane(Mt([L]),O),vt=A(st);return st.delete(),Z(vt)},e.Manifold.prototype.decompose=function(){let L=this._Decompose(),O=A(L);return L.delete(),Z(O)},e.Manifold.prototype.boundingBox=function(){G(this);let L=this._boundingBox();return{min:["x","y","z"].map(O=>L.min[O]),max:["x","y","z"].map(O=>L.max[O])}},e.Manifold.prototype.simplify=function(L=0){return H(this._Simplify(L))};class oe{constructor(O,{numProp:st=3,triVerts:vt=new Uint32Array,vertProperties:Pt=new O,mergeFromVert:$t=new Uint32Array,mergeToVert:Te=new Uint32Array,runIndex:pe=new Uint32Array,runOriginalID:Ge=new Uint32Array,faceID:nn=new Uint32Array,halfedgeTangent:Kn=new O,runTransform:Je=new O,runFlags:Ks=new Uint8Array}={}){this.numProp=st,this.triVerts=vt,this.vertProperties=Pt,this.mergeFromVert=$t,this.mergeToVert=Te,this.runIndex=pe,this.runOriginalID=Ge,this.faceID=nn,this.halfedgeTangent=Kn,this.runTransform=Je,this.runFlags=Ks}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(O){return this.triVerts.subarray(3*O,3*(O+1))}position(O){return this.vertProperties.subarray(this.numProp*O,this.numProp*O+3)}extras(O){return this.vertProperties.subarray(this.numProp*O+3,this.numProp*(O+1))}tangent(O){return this.halfedgeTangent.subarray(4*O,4*(O+1))}transform(O){let st=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(O>=0&&12*(O+1)<=(this.runTransform?.length??0)))return st;for(let vt of[0,1,2,3])for(let Pt of[0,1,2])st[4*vt+Pt]=this.runTransform[12*O+3*vt+Pt];return st}backside(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&1)!==0}hasNormals(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&2)!==0}}class ue extends oe{constructor(O){super(Float32Array,O)}merge(O=0){return new ue(e._Merge(this,O))}}class Re extends oe{constructor(O){super(Float64Array,O)}merge(O=0){return new Re(e._Merge64(this,O))}}let Pe=Symbol.for("manifold-3d.Mesh64");Re.prototype[Pe]=!0,e.Mesh=ue,e.Mesh64=Re,e.Manifold.prototype.getMesh=function(){return G(this),new ue(this._GetMeshJS())},e.Manifold.prototype.getMesh64=function(){return G(this),new Re(this._GetMesh64JS())},e.ManifoldError=function(O,...st){let vt=e._ErrorMessage(e.status[O]?.value??-1),Pt=Error.apply(this,[vt,...st]);Pt.name=this.name="ManifoldError",this.message=Pt.message,this.stack=Pt.stack,this.code=O},e.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:e.ManifoldError,writable:!0,configurable:!0}}),e.CrossSection=function(L){let{points:O,offsets:st}=dt(L);return e._OfPolygonsPacked(O,st)},e.CrossSection.evenOdd=function(L){let{points:O,offsets:st}=dt(L);return e._EvenOdd(O,st)},e.CrossSection.nonZero=function(L){let{points:O,offsets:st}=dt(L);return e._NonZero(O,st)},e.CrossSection.square=function(...L){let O;L.length==0?O={x:1,y:1}:typeof L[0]=="number"?O={x:L[0],y:L[0]}:O=_t(L);let st=L[1]||!1;return e._Square(O,st)},e.CrossSection.circle=function(L,O=0){return e._Circle(L,v(O))};function gn(L){return function(...O){O.length==1&&(O=O[0]);let st=new e.Vector_crossSection;for(let Pt of O)Kt(Pt,$t=>st.push_back($t));let vt=e["_crossSection"+L](st);return st.delete(),vt}}e.CrossSection.union=gn("UnionN"),e.CrossSection.difference=gn("DifferenceN"),e.CrossSection.intersection=gn("IntersectionN");function un(L,O){_(L,O,st=>st instanceof Array?{x:st[0],y:st[1]}:st)}e.CrossSection.hull=function(...L){L.length==1&&(L=L[0]);let O=new e.Vector_vec2;for(let vt of L)if(vt instanceof Ht)e._crossSectionCollectVertices(O,vt);else if(lt(vt))un(O,[vt]);else{let Pt=lt(vt[0])?[vt]:vt;for(let $t of Pt)un(O,$t)}let st=e._crossSectionHullPoints(O);return O.delete(),st},e.CrossSection.prototype=Object.create(Ht.prototype),Object.defineProperty(e.CrossSection,Symbol.hasInstance,{get:()=>L=>L instanceof Ht});let xn=e.Manifold;e.Manifold=function(L){return H(L?.[Pe]?e._FromMesh64(L):e._FromMesh(L))},e.Manifold.tetrahedron=function(){return H(e._Tetrahedron())},e.Manifold.cube=function(...L){let O;L.length==0?O={x:1,y:1,z:1}:typeof L[0]=="number"?O={x:L[0],y:L[0],z:L[0]}:O=Mt(L);let st=L[1]||!1;return H(e._Cube(O,st))},e.Manifold.cylinder=function(L,O,st=-1,vt=0,Pt=!1){return H(e._Cylinder(L,O,st,v(vt),Pt))},e.Manifold.sphere=function(L,O=0){return H(e._Sphere(L,v(O)))},e.Manifold.extrude=function(L,O,st=0,vt=0,Pt=[1,1],$t=!1){return Kt(L,Te=>Te.extrude(O,st,vt,Pt,$t))},e.Manifold.revolve=function(L,O=0,st=360){return Kt(L,vt=>vt.revolve(O,st))},e.Manifold.reserveIDs=function(L){return e._ReserveIDs(L)};function yn(L){return function(...O){O.length==1&&(O=O[0]);let st=new e.Vector_manifold;for(let Pt of O)st.push_back(Pt);let vt=e["_manifold"+L+"N"](st);return st.delete(),vt}}e.Manifold.union=yn("Union"),e.Manifold.difference=yn("Difference"),e.Manifold.intersection=yn("Intersection");function Vn(L,O,st){return P(vt=>function(Pt){if(vt.failed)return O-1;try{let $t=ye(Pt,"double"),Te=ye(Pt+8,"double"),pe=ye(Pt+16,"double");return L([$t,Te,pe])}catch($t){return vt.failed=!0,vt.failure=$t,O-1}},"di",st)}e.Manifold.levelSet=function(L,O,st,vt=0,Pt=-1){let $t={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return H(Vn(L,vt,Te=>e._LevelSet(Te,$t,st,vt,Pt)))},e.ExecutionContext.prototype.fromMesh=function(L){return H(L?.[Pe]?this._FromMesh64(L):this._FromMesh(L))},e.ExecutionContext.prototype.levelSet=function(L,O,st,vt=0,Pt=-1){let $t={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return H(Vn(L,vt,Te=>this._LevelSet(Te,$t,st,vt,Pt)))};function Jn(L,O){_(L,O,st=>st instanceof Array?{x:st[0],y:st[1],z:st[2]}:st)}e.Manifold.hull=function(...L){L.length==1&&(L=L[0]);let O=[],st=new e.Vector_vec3;for(let pe of L)pe instanceof xn?O.push(pe):lt(pe)?Jn(st,[pe]):Jn(st,pe);if(st.size()==0){let pe=new e.Vector_manifold;_(pe,O),st.delete();let Ge=e._manifoldHull(pe);return pe.delete(),H(Ge)}let vt=1/0;for(let pe of O){let Ge=F(pe);if(Ge!=="NoError")throw st.delete(),new e.ManifoldError(Ge);e._manifoldCollectVertices(st,pe),pe._IsEmpty()||(vt=Math.min(vt,pe._GetPrecision()))}let Pt=e._manifoldHullPoints(st);if(st.delete(),!isFinite(vt)||vt==Pt._GetPrecision())return H(Pt);let $t=Pt._WithPrecision(vt);Pt.delete();let Te=$t._Hull();return $t.delete(),H(Te)},e.Manifold.prototype=Object.create(xn.prototype),Object.defineProperty(e.Manifold,Symbol.hasInstance,{get:()=>L=>L instanceof xn}),e.triangulate=function(L,O=-1,st=!0){let{points:vt,offsets:Pt}=dt(L),$t=e._Triangulate(vt,Pt,O,st),Te=$t.length/3,pe=new Array(Te);for(let Ge=0,nn=0;Ge<Te;Ge++,nn+=3)pe[Ge]=[$t[nn],$t[nn+1],$t[nn+2]];return pe},e.version=function(){let L=e._Version();return[L[0],L[1],L[2]]}};var l=[],c="./this.program",h=(_,v)=>{throw v},f=import.meta.url,u="";function m(_){return e.locateFile?e.locateFile(_,u):u+_}var g,x;if(s){var d=a("node:fs");f.startsWith("file:")&&(u=a("node:path").dirname(a("node:url").fileURLToPath(f))+"/"),x=_=>{_=D(_)?new URL(_):_;var v=d.readFileSync(_);return v},g=async(_,v=!0)=>{_=D(_)?new URL(_):_;var A=d.readFileSync(_,v?void 0:"utf8");return A},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),h=(_,v)=>{throw process.exitCode=_,v}}else if(n||r){try{u=new URL(".",f).href}catch{}r&&(x=_=>{var v=new XMLHttpRequest;return v.open("GET",_,!1),v.responseType="arraybuffer",v.send(null),new Uint8Array(v.response)}),g=async _=>{if(D(_))return new Promise((A,P)=>{var F=new XMLHttpRequest;F.open("GET",_,!0),F.responseType="arraybuffer",F.onload=()=>{if(F.status==200||F.status==0&&F.response){A(F.response);return}P(F.status)},F.onerror=P,F.send(null)});var v=await fetch(_,{credentials:"same-origin"});if(v.ok)return v.arrayBuffer();throw new Error(v.status+" : "+v.url)}}var p=console.log.bind(console),M=console.error.bind(console),C,E=!1,D=_=>_.startsWith("file://"),T,y,w,B,I,k,W,U,X,K,et,q,ot=!1;function Q(){var _=oo.buffer;w=new Int8Array(_),I=new Int16Array(_),B=new Uint8Array(_),k=new Uint16Array(_),W=new Int32Array(_),U=new Uint32Array(_),X=new Float32Array(_),K=new Float64Array(_),et=new BigInt64Array(_),q=new BigUint64Array(_)}function ut(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Bn(e.preRun.shift());we(qe)}function wt(){ot=!0,Lr.K()}function Nt(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)Qe(e.postRun.shift());we(he)}function Qt(_){e.onAbort?.(_),_="Aborted("+_+")",M(_),E=!0,_+=". Build with -sASSERTIONS for more info.";var v=new WebAssembly.RuntimeError(_);throw y?.(v),v}var nt;function xt(){return e.locateFile?m("manifold.wasm"):new URL("manifold.wasm",import.meta.url).href}function Ut(_){if(_==nt&&C)return new Uint8Array(C);if(x)return x(_);throw"both async and sync fetching of the wasm failed"}async function qt(_){if(!C)try{var v=await g(_);return new Uint8Array(v)}catch{}return Ut(_)}async function Ct(_,v){try{var A=await qt(_),P=await WebAssembly.instantiate(A,v);return P}catch(F){M(`failed to asynchronously prepare wasm: ${F}`),Qt(F)}}async function ie(_,v,A){if(!_&&!D(v)&&!s)try{var P=fetch(v,{credentials:"same-origin"}),F=await WebAssembly.instantiateStreaming(P,A);return F}catch(G){M(`wasm streaming compile failed: ${G}`),M("falling back to ArrayBuffer instantiation")}return Ct(v,A)}function Oe(){var _={a:Ng};return _}async function jt(){function _(G,Z){return Lr=G.exports,Lr=Ug(Lr),Lg(Lr),Q(),Lr}function v(G){return _(G.instance)}var A=Oe();if(e.instantiateWasm)return new Promise((G,Z)=>{e.instantiateWasm(A,(H,lt)=>{G(_(H,lt))})});nt??(nt=xt());var P=await ie(C,nt,A),F=v(P);return F}class xe{constructor(v){Sf(this,"name","ExitStatus");this.message=`Program terminated with exit(${v})`,this.status=v}}var we=_=>{for(;_.length>0;)_.shift()(e)},he=[],Qe=_=>he.push(_),qe=[],Bn=_=>qe.push(_);function ye(_,v="i8"){switch(v.endsWith("*")&&(v="*"),v){case"i1":return w[_>>>0];case"i8":return w[_>>>0];case"i16":return I[_>>>1>>>0];case"i32":return W[_>>>2>>>0];case"i64":return et[_>>>3>>>0];case"float":return X[_>>>2>>>0];case"double":return K[_>>>3>>>0];case"*":return U[_>>>2>>>0];default:Qt(`invalid type for getValue: ${v}`)}}var Zn=!0;function Ze(_,v,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":w[_>>>0]=v;break;case"i8":w[_>>>0]=v;break;case"i16":I[_>>>1>>>0]=v;break;case"i32":W[_>>>2>>>0]=v;break;case"i64":et[_>>>3>>>0]=BigInt(v);break;case"float":X[_>>>2>>>0]=v;break;case"double":K[_>>>3>>>0]=v;break;case"*":U[_>>>2>>>0]=v;break;default:Qt(`invalid type for setValue: ${A}`)}}class In{constructor(v){this.excPtr=v,this.ptr=v-24}set_type(v){U[this.ptr+4>>>2>>>0]=v}get_type(){return U[this.ptr+4>>>2>>>0]}set_destructor(v){U[this.ptr+8>>>2>>>0]=v}get_destructor(){return U[this.ptr+8>>>2>>>0]}set_caught(v){v=v?1:0,w[this.ptr+12>>>0]=v}get_caught(){return w[this.ptr+12>>>0]!=0}set_rethrown(v){v=v?1:0,w[this.ptr+13>>>0]=v}get_rethrown(){return w[this.ptr+13>>>0]!=0}init(v,A){this.set_adjusted_ptr(0),this.set_type(v),this.set_destructor(A)}set_adjusted_ptr(v){U[this.ptr+16>>>2>>>0]=v}get_adjusted_ptr(){return U[this.ptr+16>>>2>>>0]}}var Dn=0,zn=0;function V(_,v,A){_>>>=0,v>>>=0,A>>>=0;var P=new In(_);throw P.init(v,A),Dn=_,zn++,Dn}var kn=()=>Qt(""),De={},Ue=_=>{for(;_.length;){var v=_.pop(),A=_.pop();A(v)}};function Tt(_){return this.fromWireType(U[_>>>2>>>0])}var Ve={},Jt={},re={},R=class extends Error{constructor(v){super(v),this.name="InternalError"}},S=_=>{throw new R(_)},$=(_,v,A)=>{_.forEach(H=>re[H]=v);function P(H){var lt=A(H);lt.length!==_.length&&S("Mismatched type converter count");for(var dt=0;dt<_.length;++dt)rt(_[dt],lt[dt])}var F=new Array(v.length),G=[],Z=0;for(let[H,lt]of v.entries())Jt.hasOwnProperty(lt)?F[H]=Jt[lt]:(G.push(lt),Ve.hasOwnProperty(lt)||(Ve[lt]=[]),Ve[lt].push(()=>{F[H]=Jt[lt],++Z,Z===G.length&&P(F)}));G.length===0&&P(F)},gt=function(_){_>>>=0;var v=De[_];delete De[_];var A=v.rawConstructor,P=v.rawDestructor,F=v.fields,G=F.map(Z=>Z.getterReturnType).concat(F.map(Z=>Z.setterArgumentType));$([_],G,Z=>{var H={};for(var[lt,dt]of F.entries()){let _t=Z[lt],Mt=dt.getter,Bt=dt.getterContext,zt=Z[lt+F.length],Ht=dt.setter,Kt=dt.setterContext;H[dt.fieldName]={read:oe=>_t.fromWireType(Mt(Bt,oe)),write:(oe,ue)=>{var Re=[];Ht(Kt,oe,zt.toWireType(Re,ue)),Ue(Re)},optional:_t.optional}}return[{name:v.name,fromWireType:_t=>{var Mt={};for(var Bt in H)Mt[Bt]=H[Bt].read(_t);return P(_t),Mt},toWireType:(_t,Mt)=>{for(var Bt in H)if(!(Bt in Mt)&&!H[Bt].optional)throw new TypeError(`Missing field: "${Bt}"`);var zt=A();for(Bt in H)H[Bt].write(zt,Mt[Bt]);return _t!==null&&_t.push(P,zt),zt},readValueFromPointer:Tt,destructorFunction:P}]})},it=_=>{_>>>=0;for(var v="";;){var A=B[_++>>>0];if(!A)return v;v+=String.fromCharCode(A)}},bt=class extends Error{constructor(v){super(v),this.name="BindingError"}},ft=_=>{throw new bt(_)};function ct(_,v,A={}){var P=v.name;if(_||ft(`type "${P}" must have a positive integer typeid pointer`),Jt.hasOwnProperty(_)){if(A.ignoreDuplicateRegistrations)return;ft(`Cannot register type '${P}' twice`)}if(Jt[_]=v,delete re[_],Ve.hasOwnProperty(_)){var F=Ve[_];delete Ve[_],F.forEach(G=>G())}}function rt(_,v,A={}){return ct(_,v,A)}var At=(_,v,A)=>{switch(v){case 1:return A?P=>w[P>>>0]:P=>B[P>>>0];case 2:return A?P=>I[P>>>1>>>0]:P=>k[P>>>1>>>0];case 4:return A?P=>W[P>>>2>>>0]:P=>U[P>>>2>>>0];case 8:return A?P=>et[P>>>3>>>0]:P=>q[P>>>3>>>0];default:throw new TypeError(`invalid integer width (${v}): ${_}`)}},kt=function(_,v,A,P,F){_>>>=0,v>>>=0,A>>>=0,v=it(v);let G=P===0n,Z=H=>H;if(G){let H=A*8;Z=lt=>BigInt.asUintN(H,lt),F=Z(F)}rt(_,{name:v,fromWireType:Z,toWireType:(H,lt)=>(typeof lt=="number"&&(lt=BigInt(lt)),lt),readValueFromPointer:At(v,A,!G),destructorFunction:null})};function N(_,v,A,P){_>>>=0,v>>>=0,v=it(v),rt(_,{name:v,fromWireType:function(F){return!!F},toWireType:function(F,G){return G?A:P},readValueFromPointer:function(F){return this.fromWireType(B[F>>>0])},destructorFunction:null})}var at=_=>({count:_.count,deleteScheduled:_.deleteScheduled,preservePointerOnDelete:_.preservePointerOnDelete,ptr:_.ptr,ptrType:_.ptrType,smartPtr:_.smartPtr,smartPtrType:_.smartPtrType}),mt=_=>{function v(A){return A.$$.ptrType.registeredClass.name}ft(v(_)+" instance already deleted")},yt=!1,It=_=>{},Lt=_=>{_.smartPtr?_.smartPtrType.rawDestructor(_.smartPtr):_.ptrType.registeredClass.rawDestructor(_.ptr)},ee=_=>{_.count.value-=1;var v=_.count.value===0;v&&Lt(_)},pt=_=>globalThis.FinalizationRegistry?(yt=new FinalizationRegistry(v=>{ee(v.$$)}),pt=v=>{var A=v.$$,P=!!A.smartPtr;if(P){var F={$$:A};yt.register(v,F,v)}return v},It=v=>yt.unregister(v),pt(_)):(pt=v=>v,_),le=[],Xt=()=>{for(;le.length;){var _=le.pop();_.$$.deleteScheduled=!1,_.delete()}},Dt,fe=()=>{let _=$e.prototype;Object.assign(_,{isAliasOf(A){if(!(this instanceof $e)||!(A instanceof $e))return!1;var P=this.$$.ptrType.registeredClass,F=this.$$.ptr;A.$$=A.$$;for(var G=A.$$.ptrType.registeredClass,Z=A.$$.ptr;P.baseClass;)F=P.upcast(F),P=P.baseClass;for(;G.baseClass;)Z=G.upcast(Z),G=G.baseClass;return P===G&&F===Z},clone(){if(this.$$.ptr||mt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var A=pt(Object.create(Object.getPrototypeOf(this),{$$:{value:at(this.$$)}}));return A.$$.count.value+=1,A.$$.deleteScheduled=!1,A},delete(){this.$$.ptr||mt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ft("Object already scheduled for deletion"),It(this),ee(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||mt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ft("Object already scheduled for deletion"),le.push(this),le.length===1&&Dt&&Dt(Xt),this.$$.deleteScheduled=!0,this}});let v=Symbol.dispose;v&&(_[v]=_.delete)};function $e(){}var An=(_,v)=>Object.defineProperty(v,"name",{value:_}),Zs={},ns=(_,v,A)=>{if(_[v].overloadTable===void 0){var P=_[v];_[v]=function(...F){return _[v].overloadTable.hasOwnProperty(F.length)||ft(`Function '${A}' called with an invalid number of arguments (${F.length}) - expects one of (${_[v].overloadTable})!`),_[v].overloadTable[F.length].apply(this,F)},_[v].overloadTable=[],_[v].overloadTable[P.argCount]=P}},Pr=(_,v,A)=>{e.hasOwnProperty(_)?((A===void 0||e[_].overloadTable!==void 0&&e[_].overloadTable[A]!==void 0)&&ft(`Cannot register public name '${_}' twice`),ns(e,_,_),e[_].overloadTable.hasOwnProperty(A)&&ft(`Cannot register multiple overloads of a function with the same number of arguments (${A})!`),e[_].overloadTable[A]=v):(e[_]=v,e[_].argCount=A)},to=48,eo=57,Gi=_=>{_=_.replace(/[^a-zA-Z0-9_]/g,"$");var v=_.charCodeAt(0);return v>=to&&v<=eo?`_${_}`:_};function js(_,v,A,P,F,G,Z,H){this.name=_,this.constructor=v,this.instancePrototype=A,this.rawDestructor=P,this.baseClass=F,this.getActualType=G,this.upcast=Z,this.downcast=H,this.pureVirtualFunctions=[]}var is=(_,v,A)=>{for(;v!==A;)v.upcast||ft(`Expected null or instance of ${A.name}, got an instance of ${v.name}`),_=v.upcast(_),v=v.baseClass;return _},rs=_=>{if(_===null)return"null";var v=typeof _;return v==="object"||v==="array"||v==="function"?_.toString():""+_};function ss(_,v){if(v===null)return this.isReference&&ft(`null is not a valid ${this.name}`),0;v.$$||ft(`Cannot pass "${rs(v)}" as a ${this.name}`),v.$$.ptr||ft(`Cannot pass deleted object as a pointer of type ${this.name}`);var A=v.$$.ptrType.registeredClass,P=is(v.$$.ptr,A,this.registeredClass);return P}function no(_,v){var A;if(v===null)return this.isReference&&ft(`null is not a valid ${this.name}`),this.isSmartPointer?(A=this.rawConstructor(),_!==null&&_.push(this.rawDestructor,A),A):0;(!v||!v.$$)&&ft(`Cannot pass "${rs(v)}" as a ${this.name}`),v.$$.ptr||ft(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&v.$$.ptrType.isConst&&ft(`Cannot convert argument of type ${v.$$.smartPtrType?v.$$.smartPtrType.name:v.$$.ptrType.name} to parameter type ${this.name}`);var P=v.$$.ptrType.registeredClass;if(A=is(v.$$.ptr,P,this.registeredClass),this.isSmartPointer)switch(v.$$.smartPtr===void 0&&ft("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:v.$$.smartPtrType===this?A=v.$$.smartPtr:ft(`Cannot convert argument of type ${v.$$.smartPtrType?v.$$.smartPtrType.name:v.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:A=v.$$.smartPtr;break;case 2:if(v.$$.smartPtrType===this)A=v.$$.smartPtr;else{var F=v.clone();A=this.rawShare(A,Fe.toHandle(()=>F.delete())),_!==null&&_.push(this.rawDestructor,A)}break;default:ft("Unsupported sharing policy")}return A}function io(_,v){if(v===null)return this.isReference&&ft(`null is not a valid ${this.name}`),0;v.$$||ft(`Cannot pass "${rs(v)}" as a ${this.name}`),v.$$.ptr||ft(`Cannot pass deleted object as a pointer of type ${this.name}`),v.$$.ptrType.isConst&&ft(`Cannot convert argument of type ${v.$$.ptrType.name} to parameter type ${this.name}`);var A=v.$$.ptrType.registeredClass,P=is(v.$$.ptr,A,this.registeredClass);return P}var fr=(_,v,A)=>{if(v===A)return _;if(A.baseClass===void 0)return null;var P=fr(_,v,A.baseClass);return P===null?null:A.downcast(P)},kc={},ro=(_,v)=>{for(v===void 0&&ft("ptr should not be undefined");_.baseClass;)v=_.upcast(v),_=_.baseClass;return v},so=(_,v)=>(v=ro(_,v),kc[v]),as=(_,v)=>{(!v.ptrType||!v.ptr)&&S("makeClassHandle requires ptr and ptrType");var A=!!v.smartPtrType,P=!!v.smartPtr;return A!==P&&S("Both smartPtrType and smartPtr must be specified"),v.count={value:1},pt(Object.create(_,{$$:{value:v,writable:!0}}))};function Vc(_){var v=this.getPointee(_);if(!v)return this.destructor(_),null;var A=so(this.registeredClass,v);if(A!==void 0){if(A.$$.count.value===0)return A.$$.ptr=v,A.$$.smartPtr=_,A.clone();var P=A.clone();return this.destructor(_),P}function F(){return this.isSmartPointer?as(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:v,smartPtrType:this,smartPtr:_}):as(this.registeredClass.instancePrototype,{ptrType:this,ptr:_})}var G=this.registeredClass.getActualType(v),Z=Zs[G];if(!Z)return F.call(this);var H;this.isConst?H=Z.constPointerType:H=Z.pointerType;var lt=fr(v,this.registeredClass,H.registeredClass);return lt===null?F.call(this):this.isSmartPointer?as(H.registeredClass.instancePrototype,{ptrType:H,ptr:lt,smartPtrType:this,smartPtr:_}):as(H.registeredClass.instancePrototype,{ptrType:H,ptr:lt})}var Gc=()=>{Object.assign(Ir.prototype,{getPointee(_){return this.rawGetPointee&&(_=this.rawGetPointee(_)),_},destructor(_){this.rawDestructor?.(_)},readValueFromPointer:Tt,fromWireType:Vc})};function Ir(_,v,A,P,F,G,Z,H,lt,dt,_t){this.name=_,this.registeredClass=v,this.isReference=A,this.isConst=P,this.isSmartPointer=F,this.pointeeType=G,this.sharingPolicy=Z,this.rawGetPointee=H,this.rawConstructor=lt,this.rawShare=dt,this.rawDestructor=_t,!F&&v.baseClass===void 0?P?(this.toWireType=ss,this.destructorFunction=null):(this.toWireType=io,this.destructorFunction=null):this.toWireType=no}var b=(_,v,A)=>{e.hasOwnProperty(_)||S("Replacing nonexistent public symbol"),e[_].overloadTable!==void 0&&A!==void 0?e[_].overloadTable[A]=v:(e[_]=v,e[_].argCount=A)},z=_=>Js.get(_),tt=(_,v,A=[],P=!1)=>{var F=z(v),G=F(...A);function Z(H){return _[0]=="p"?H>>>0:H}return Z(G)},J=(_,v,A=!1)=>(...P)=>tt(_,v,P,A),j=(_,v,A=!1)=>{_=it(_);function P(){if(_.includes("p"))return J(_,v,A);var G=z(v);return G}var F=P();return typeof F!="function"&&ft(`unknown function pointer with signature ${_}: ${v}`),F};class Rt extends Error{}var Vt=_=>{var v=Mf(_),A=it(v);return Wi(v),A},Et=(_,v)=>{var A=[],P={};function F(G){if(!P[G]&&!Jt[G]){if(re[G]){re[G].forEach(F);return}A.push(G),P[G]=!0}}throw v.forEach(F),new Rt(`${_}: `+A.map(Vt).join([", "]))};function Ft(_,v,A,P,F,G,Z,H,lt,dt,_t,Mt,Bt){_>>>=0,v>>>=0,A>>>=0,P>>>=0,F>>>=0,G>>>=0,Z>>>=0,H>>>=0,lt>>>=0,dt>>>=0,_t>>>=0,Mt>>>=0,Bt>>>=0,_t=it(_t),G=j(F,G),H&&(H=j(Z,H)),dt&&(dt=j(lt,dt)),Bt=j(Mt,Bt);var zt=Gi(_t);Pr(zt,function(){Et(`Cannot construct ${_t} due to unbound types`,[P])}),$([_,v,A],P?[P]:[],Ht=>{var yn;Ht=Ht[0];var Kt,oe;P?(Kt=Ht.registeredClass,oe=Kt.instancePrototype):oe=$e.prototype;var ue=An(_t,function(...Vn){if(Object.getPrototypeOf(this)!==Re)throw new bt(`Use 'new' to construct ${_t}`);if(Pe.constructor_body===void 0)throw new bt(`${_t} has no accessible constructor`);var Jn=Pe.constructor_body[Vn.length];if(Jn===void 0)throw new bt(`Tried to invoke ctor of ${_t} with invalid number of parameters (${Vn.length}) - expected (${Object.keys(Pe.constructor_body).toString()}) parameters instead!`);return Jn.apply(this,Vn)}),Re=Object.create(oe,{constructor:{value:ue}});ue.prototype=Re;var Pe=new js(_t,ue,Re,Bt,Kt,G,H,dt);Pe.baseClass&&((yn=Pe.baseClass).__derivedClasses??(yn.__derivedClasses=[]),Pe.baseClass.__derivedClasses.push(Pe));var gn=new Ir(_t,Pe,!0,!1,!1),un=new Ir(_t+"*",Pe,!1,!1,!1),xn=new Ir(_t+" const*",Pe,!1,!0,!1);return Zs[_]={pointerType:un,constPointerType:xn},b(zt,ue),[gn,un,xn]})}var Zt=(_,v)=>{for(var A=[],P=0;P<_;P++)A.push(U[v+P*4>>>2>>>0]);return A};function se(_){for(var v=1;v<_.length;++v)if(_[v]!==null&&_[v].destructorFunction===void 0)return!0;return!1}var ve={ftfn:function(v,A,P,F,G,Z,H,lt){return function(dt){var _t=lt(null,dt),Mt=P(F,_t),Bt=Z(Mt);return Bt}},ftf:function(v,A,P,F,G,Z,H){return function(){var lt=P(F),dt=Z(lt);return dt}},tffn:function(v,A,P,F,G,Z,H){return function(){var lt=H(null,this);P(F,lt)}},ttfn:function(v,A,P,F,G,Z,H){return function(){var lt=H(null,this),dt=P(F,lt),_t=Z(dt);return _t}},ttfnn:function(v,A,P,F,G,Z,H,lt){return function(dt){var _t=H(null,this),Mt=lt(null,dt),Bt=P(F,_t,Mt),zt=Z(Bt);return zt}},ttfnntnnn:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt,Bt,zt){return function(Ht,Kt,oe,ue,Re){var Pe=H(null,this),gn=lt(null,Ht),un=dt(null,Kt),xn=_t(null,oe),yn=Mt(null,ue),Vn=Bt(null,Re),Jn=P(F,Pe,gn,un,xn,yn,Vn);zt(un);var L=Z(Jn);return L}},tffnt:function(v,A,P,F,G,Z,H,lt,dt){return function(_t){var Mt=H(null,this),Bt=lt(null,_t);P(F,Mt,Bt),dt(Bt)}},tffnnt:function(v,A,P,F,G,Z,H,lt,dt,_t){return function(Mt,Bt){var zt=H(null,this),Ht=lt(null,Mt),Kt=dt(null,Bt);P(F,zt,Ht,Kt),_t(Kt)}},ttfnnt:function(v,A,P,F,G,Z,H,lt,dt,_t){return function(Mt,Bt){var zt=H(null,this),Ht=lt(null,Mt),Kt=dt(null,Bt),oe=P(F,zt,Ht,Kt);_t(Kt);var ue=Z(oe);return ue}},tffnn:function(v,A,P,F,G,Z,H,lt){return function(dt){var _t=H(null,this),Mt=lt(null,dt);P(F,_t,Mt)}},tffnnn:function(v,A,P,F,G,Z,H,lt,dt){return function(_t,Mt){var Bt=H(null,this),zt=lt(null,_t),Ht=dt(null,Mt);P(F,Bt,zt,Ht)}},ttfnnn:function(v,A,P,F,G,Z,H,lt,dt){return function(_t,Mt){var Bt=H(null,this),zt=lt(null,_t),Ht=dt(null,Mt),Kt=P(F,Bt,zt,Ht),oe=Z(Kt);return oe}},ttfnt:function(v,A,P,F,G,Z,H,lt,dt){return function(_t){var Mt=H(null,this),Bt=lt(null,_t),zt=P(F,Mt,Bt);dt(Bt);var Ht=Z(zt);return Ht}},ttfnnnnt:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt,Bt){return function(zt,Ht,Kt,oe){var ue=H(null,this),Re=lt(null,zt),Pe=dt(null,Ht),gn=_t(null,Kt),un=Mt(null,oe),xn=P(F,ue,Re,Pe,gn,un);Bt(un);var yn=Z(xn);return yn}},ftfnn:function(v,A,P,F,G,Z,H,lt,dt){return function(_t,Mt){var Bt=lt(null,_t),zt=dt(null,Mt),Ht=P(F,Bt,zt),Kt=Z(Ht);return Kt}},ftftn:function(v,A,P,F,G,Z,H,lt,dt,_t){return function(Mt,Bt){var zt=lt(null,Mt),Ht=dt(null,Bt),Kt=P(F,zt,Ht);_t(zt);var oe=Z(Kt);return oe}},ftfnt:function(v,A,P,F,G,Z,H,lt,dt,_t){return function(Mt,Bt){var zt=lt(null,Mt),Ht=dt(null,Bt),Kt=P(F,zt,Ht);_t(Ht);var oe=Z(Kt);return oe}},fffnn:function(v,A,P,F,G,Z,H,lt,dt){return function(_t,Mt){var Bt=lt(null,_t),zt=dt(null,Mt);P(F,Bt,zt)}},ttfntn:function(v,A,P,F,G,Z,H,lt,dt,_t){return function(Mt,Bt){var zt=H(null,this),Ht=lt(null,Mt),Kt=dt(null,Bt),oe=P(F,zt,Ht,Kt);_t(Ht);var ue=Z(oe);return ue}},ttfnnnn:function(v,A,P,F,G,Z,H,lt,dt,_t){return function(Mt,Bt,zt){var Ht=H(null,this),Kt=lt(null,Mt),oe=dt(null,Bt),ue=_t(null,zt),Re=P(F,Ht,Kt,oe,ue),Pe=Z(Re);return Pe}},ttfntt:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt){return function(Bt,zt){var Ht=H(null,this),Kt=lt(null,Bt),oe=dt(null,zt),ue=P(F,Ht,Kt,oe);_t(Kt),Mt(oe);var Re=Z(ue);return Re}},ftfnnntn:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt,Bt,zt){return function(Ht,Kt,oe,ue,Re){var Pe=lt(null,Ht),gn=dt(null,Kt),un=_t(null,oe),xn=Mt(null,ue),yn=Bt(null,Re),Vn=P(F,Pe,gn,un,xn,yn);zt(xn);var Jn=Z(Vn);return Jn}},ftfnnnnt:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt,Bt,zt){return function(Ht,Kt,oe,ue,Re){var Pe=lt(null,Ht),gn=dt(null,Kt),un=_t(null,oe),xn=Mt(null,ue),yn=Bt(null,Re),Vn=P(F,Pe,gn,un,xn,yn);zt(yn);var Jn=Z(Vn);return Jn}},ftfnnnn:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt){return function(Bt,zt,Ht,Kt){var oe=lt(null,Bt),ue=dt(null,zt),Re=_t(null,Ht),Pe=Mt(null,Kt),gn=P(F,oe,ue,Re,Pe),un=Z(gn);return un}},ftfntn:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt){return function(Bt,zt,Ht){var Kt=lt(null,Bt),oe=dt(null,zt),ue=_t(null,Ht),Re=P(F,Kt,oe,ue);Mt(oe);var Pe=Z(Re);return Pe}},ftfntnnn:function(v,A,P,F,G,Z,H,lt,dt,_t,Mt,Bt,zt){return function(Ht,Kt,oe,ue,Re){var Pe=lt(null,Ht),gn=dt(null,Kt),un=_t(null,oe),xn=Mt(null,ue),yn=Bt(null,Re),Vn=P(F,Pe,gn,un,xn,yn);zt(gn);var Jn=Z(Vn);return Jn}},fff:function(v,A,P,F,G,Z,H){return function(){P(F)}}};function Wt(_,v,A,P){let F=[v?"t":"f",A?"t":"f",P?"t":"f"];for(let G=v?1:2;G<_.length;++G){let Z=_[G],H="";Z.destructorFunction===void 0?H="u":Z.destructorFunction===null?H="n":H="t",F.push(H)}return F.join("")}function de(_,v,A,P,F,G){var Z=v.length;Z<2&&ft("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var H=v[1]!==null&&A!==null,lt=se(v),dt=!v[0].isVoid,_t=v[0],Mt=v[1],Bt=[_,ft,P,F,Ue,_t.fromWireType.bind(_t),Mt?.toWireType.bind(Mt)],zt=2;zt<Z;++zt){var Ht=v[zt];Bt.push(Ht.toWireType.bind(Ht))}if(!lt)for(var zt=H?1:2;zt<v.length;++zt)v[zt].destructorFunction!==null&&Bt.push(v[zt].destructorFunction);var Kt=Wt(v,H,dt,G),oe=ve[Kt](...Bt);return An(_,oe)}var je=function(_,v,A,P,F,G){_>>>=0,A>>>=0,P>>>=0,F>>>=0,G>>>=0;var Z=Zt(v,A);F=j(P,F),$([],[_],H=>{H=H[0];var lt=`constructor ${H.name}`;if(H.registeredClass.constructor_body===void 0&&(H.registeredClass.constructor_body=[]),H.registeredClass.constructor_body[v-1]!==void 0)throw new bt(`Cannot register multiple constructors with identical number of parameters (${v-1}) for class '${H.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return H.registeredClass.constructor_body[v-1]=()=>{Et(`Cannot construct ${H.name} due to unbound types`,Z)},$([],Z,dt=>(dt.splice(1,0,null),H.registeredClass.constructor_body[v-1]=de(lt,dt,null,F,G),[])),[]})},Le=_=>{_=_.trim();let v=_.indexOf("(");return v===-1?_:_.slice(0,v)},Ne=function(_,v,A,P,F,G,Z,H,lt,dt){_>>>=0,v>>>=0,P>>>=0,F>>>=0,G>>>=0,Z>>>=0;var _t=Zt(A,P);v=it(v),v=Le(v),G=j(F,G,lt),$([],[_],Mt=>{Mt=Mt[0];var Bt=`${Mt.name}.${v}`;v.startsWith("@@")&&(v=Symbol[v.substring(2)]),H&&Mt.registeredClass.pureVirtualFunctions.push(v);function zt(){Et(`Cannot call ${Bt} due to unbound types`,_t)}var Ht=Mt.registeredClass.instancePrototype,Kt=Ht[v];return Kt===void 0||Kt.overloadTable===void 0&&Kt.className!==Mt.name&&Kt.argCount===A-2?(zt.argCount=A-2,zt.className=Mt.name,Ht[v]=zt):(ns(Ht,v,Bt),Ht[v].overloadTable[A-2]=zt),$([],_t,oe=>{var ue=de(Bt,oe,Mt,G,Z,lt);return Ht[v].overloadTable===void 0?(ue.argCount=A-2,Ht[v]=ue):Ht[v].overloadTable[A-2]=ue,[]}),[]})},mn=function(_,v,A){_>>>=0,v>>>=0,_=it(_),$([],[v],P=>(P=P[0],e[_]=P.fromWireType(A),[]))},Gt=[],tn=[0,1,,1,null,1,!0,1,!1,1];function Se(_){_>>>=0,_>9&&--tn[_+1]===0&&(tn[_]=void 0,Gt.push(_))}var Fe={toValue:_=>(_||ft(`Cannot use deleted val. handle = ${_}`),tn[_]),toHandle:_=>{switch(_){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let v=Gt.pop()||tn.length;return tn[v]=_,tn[v+1]=1,v}}}},hn={name:"emscripten::val",fromWireType:_=>{var v=Fe.toValue(_);return Se(_),v},toWireType:(_,v)=>Fe.toHandle(v),readValueFromPointer:Tt,destructorFunction:null};function os(_){return _>>>=0,rt(_,hn)}var ai=(_,v,A)=>{switch(v){case 1:return A?function(P){return this.fromWireType(w[P>>>0])}:function(P){return this.fromWireType(B[P>>>0])};case 2:return A?function(P){return this.fromWireType(I[P>>>1>>>0])}:function(P){return this.fromWireType(k[P>>>1>>>0])};case 4:return A?function(P){return this.fromWireType(W[P>>>2>>>0])}:function(P){return this.fromWireType(U[P>>>2>>>0])};default:throw new TypeError(`invalid integer width (${v}): ${_}`)}};function Hi(_){return _===0?"object":_===1?"number":"string"}function be(_,v,A,P,F){_>>>=0,v>>>=0,A>>>=0,v=it(v);let G=Hi(F);switch(G){case"object":{let dt=function(){};dt.values={},rt(_,{name:v,constructor:dt,valueType:G,fromWireType:function(_t){return this.constructor.values[_t]},toWireType:(_t,Mt)=>Mt.value,readValueFromPointer:ai(v,A,P),destructorFunction:null}),Pr(v,dt);break}case"number":{var Z={};rt(_,{name:v,keysMap:Z,valueType:G,fromWireType:dt=>dt,toWireType:(dt,_t)=>_t,readValueFromPointer:ai(v,A,P),destructorFunction:null}),Pr(v,Z),delete e[v].argCount;break}case"string":{var H={},lt={},Z={};rt(_,{name:v,valuesMap:H,reverseMap:lt,keysMap:Z,valueType:G,fromWireType:function(_t){return this.reverseMap[_t]},toWireType:function(_t,Mt){return this.valuesMap[Mt]},readValueFromPointer:ai(v,A,P),destructorFunction:null}),Pr(v,Z),delete e[v].argCount;break}}}var sn=(_,v)=>{var A=Jt[_];return A===void 0&&ft(`${v} has unknown type ${Vt(_)}`),A};function jn(_,v,A){_>>>=0,v>>>=0;var P=sn(_,"enum");switch(v=it(v),P.valueType){case"object":{var F=P.constructor,G=Object.create(P.constructor.prototype,{value:{value:A},constructor:{value:An(`${P.name}_${v}`,function(){})}});F.values[A]=G,F[v]=G;break}case"number":{P.keysMap[v]=A;break}case"string":{P.valuesMap[v]=A,P.reverseMap[A]=v,P.keysMap[v]=v;break}}}var Be=(_,v)=>{switch(v){case 4:return function(A){return this.fromWireType(X[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(K[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${v}): ${_}`)}},an=function(_,v,A){_>>>=0,v>>>=0,A>>>=0,v=it(v),rt(_,{name:v,fromWireType:P=>P,toWireType:(P,F)=>F,readValueFromPointer:Be(v,A),destructorFunction:null})};function oi(_,v,A,P,F,G,Z,H){_>>>=0,A>>>=0,P>>>=0,F>>>=0,G>>>=0;var lt=Zt(v,A);_=it(_),_=Le(_),F=j(P,F,Z),Pr(_,function(){Et(`Cannot call ${_} due to unbound types`,lt)},v-1),$([],lt,dt=>{var _t=[dt[0],null].concat(dt.slice(1));return b(_,de(_,_t,null,F,G,Z),v-1),[]})}var ao=function(_,v,A,P,F){_>>>=0,v>>>=0,A>>>=0,v=it(v);let G=P===0,Z=lt=>lt;if(G){var H=32-8*A;Z=lt=>lt<<H>>>H,F=Z(F)}rt(_,{name:v,fromWireType:Z,toWireType:(lt,dt)=>dt,readValueFromPointer:At(v,A,P!==0),destructorFunction:null})},Vm=(_,v,A)=>{let P=(F,G)=>{let Z=0;return{next(){if(Z>=F)return{done:!0};let H=Z;return Z++,{value:G(H),done:!1}},[Symbol.iterator](){return this}}};_[Symbol.iterator]||(_[Symbol.iterator]=function(){let F=this[v]();return P(F,G=>this[A](G))})},Gm=function(_,v,A,P){_>>>=0,v>>>=0,A>>>=0,P>>>=0,A=it(A),P=it(P),$([],[_,v],F=>{let G=F[0];return Vm(G.registeredClass.instancePrototype,A,P),[]})};function Hm(_,v,A){_>>>=0,A>>>=0;var P=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],F=P[v];function G(Z){var H=U[Z>>>2>>>0],lt=U[Z+4>>>2>>>0];return new F(w.buffer,lt,H)}A=it(A),rt(_,{name:A,fromWireType:G,readValueFromPointer:G},{ignoreDuplicateRegistrations:!0})}var Wm=Object.assign({optional:!0},hn);function Xm(_,v){_>>>=0,v>>>=0,rt(_,Wm)}var qm=(_,v,A,P)=>{if(A>>>=0,!(P>0))return 0;for(var F=A,G=A+P-1,Z=0;Z<_.length;++Z){var H=_.codePointAt(Z);if(H<=127){if(A>=G)break;v[A++>>>0]=H}else if(H<=2047){if(A+1>=G)break;v[A++>>>0]=192|H>>6,v[A++>>>0]=128|H&63}else if(H<=65535){if(A+2>=G)break;v[A++>>>0]=224|H>>12,v[A++>>>0]=128|H>>6&63,v[A++>>>0]=128|H&63}else{if(A+3>=G)break;v[A++>>>0]=240|H>>18,v[A++>>>0]=128|H>>12&63,v[A++>>>0]=128|H>>6&63,v[A++>>>0]=128|H&63,Z++}}return v[A>>>0]=0,A-F},$m=(_,v,A)=>qm(_,B,v,A),Ym=_=>{for(var v=0,A=0;A<_.length;++A){var P=_.charCodeAt(A);P<=127?v++:P<=2047?v+=2:P>=55296&&P<=57343?(v+=4,++A):v+=3}return v},df=globalThis.TextDecoder&&new TextDecoder,pf=(_,v,A,P)=>{var F=v+A;if(P)return F;for(;_[v]&&!(v>=F);)++v;return v},Zm=(_,v=0,A,P)=>{v>>>=0;var F=pf(_,v,A,P);if(F-v>16&&_.buffer&&df)return df.decode(_.subarray(v,F));for(var G="";v<F;){var Z=_[v++];if(!(Z&128)){G+=String.fromCharCode(Z);continue}var H=_[v++]&63;if((Z&224)==192){G+=String.fromCharCode((Z&31)<<6|H);continue}var lt=_[v++]&63;if((Z&240)==224?Z=(Z&15)<<12|H<<6|lt:Z=(Z&7)<<18|H<<12|lt<<6|_[v++]&63,Z<65536)G+=String.fromCharCode(Z);else{var dt=Z-65536;G+=String.fromCharCode(55296|dt>>10,56320|dt&1023)}}return G},jm=(_,v,A)=>(_>>>=0,_?Zm(B,_,v,A):"");function Jm(_,v){_>>>=0,v>>>=0,v=it(v);var A=!0;rt(_,{name:v,fromWireType(P){var F=U[P>>>2>>>0],G=P+4,Z;if(A)Z=jm(G,F,!0);else{Z="";for(var H=0;H<F;++H)Z+=String.fromCharCode(B[G+H>>>0])}return Wi(P),Z},toWireType(P,F){F instanceof ArrayBuffer&&(F=new Uint8Array(F));var G,Z=typeof F=="string";Z||ArrayBuffer.isView(F)&&F.BYTES_PER_ELEMENT==1||ft("Cannot pass non-string to std::string"),A&&Z?G=Ym(F):G=F.length;var H=qc(4+G+1),lt=H+4;if(U[H>>>2>>>0]=G,Z)if(A)$m(F,lt,G+1);else for(var dt=0;dt<G;++dt){var _t=F.charCodeAt(dt);_t>255&&(Wi(H),ft("String has UTF-16 code units that do not fit in 8 bits")),B[lt+dt>>>0]=_t}else B.set(F,lt>>>0);return P!==null&&P.push(Wi,H),H},readValueFromPointer:Tt,destructorFunction(P){Wi(P)}})}var mf=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Km=(_,v,A)=>{var P=_>>>1,F=pf(k,P,v/2,A);if(F-P>16&&mf)return mf.decode(k.subarray(P>>>0,F>>>0));for(var G="",Z=P;Z<F;++Z){var H=k[Z>>>0];G+=String.fromCharCode(H)}return G},Qm=(_,v,A)=>{if(A??(A=2147483647),A<2)return 0;A-=2;for(var P=v,F=A<_.length*2?A/2:_.length,G=0;G<F;++G){var Z=_.charCodeAt(G);I[v>>>1>>>0]=Z,v+=2}return I[v>>>1>>>0]=0,v-P},tg=_=>_.length*2,eg=(_,v,A)=>{for(var P="",F=_>>>2,G=0;!(G>=v/4);G++){var Z=U[F+G>>>0];if(!Z&&!A)break;P+=String.fromCodePoint(Z)}return P},ng=(_,v,A)=>{if(v>>>=0,A??(A=2147483647),A<4)return 0;for(var P=v,F=P+A-4,G=0;G<_.length;++G){var Z=_.codePointAt(G);if(Z>65535&&G++,W[v>>>2>>>0]=Z,v+=4,v+4>F)break}return W[v>>>2>>>0]=0,v-P},ig=_=>{for(var v=0,A=0;A<_.length;++A){var P=_.codePointAt(A);P>65535&&A++,v+=4}return v};function rg(_,v,A){_>>>=0,v>>>=0,A>>>=0,A=it(A);var P,F,G;v===2?(P=Km,F=Qm,G=tg):(P=eg,F=ng,G=ig),rt(_,{name:A,fromWireType:Z=>{var H=U[Z>>>2>>>0],lt=P(Z+4,H*v,!0);return Wi(Z),lt},toWireType:(Z,H)=>{typeof H!="string"&&ft(`Cannot pass non-string to C++ string type ${A}`);var lt=G(H),dt=qc(4+lt+v);return U[dt>>>2>>>0]=lt/v,F(H,dt+4,lt+v),Z!==null&&Z.push(Wi,dt),dt},readValueFromPointer:Tt,destructorFunction(Z){Wi(Z)}})}function sg(_,v,A,P,F,G){_>>>=0,v>>>=0,A>>>=0,P>>>=0,F>>>=0,G>>>=0,De[_]={name:it(v),rawConstructor:j(A,P),rawDestructor:j(F,G),fields:[]}}function ag(_,v,A,P,F,G,Z,H,lt,dt){_>>>=0,v>>>=0,A>>>=0,P>>>=0,F>>>=0,G>>>=0,Z>>>=0,H>>>=0,lt>>>=0,dt>>>=0,De[_].fields.push({fieldName:it(v),getterReturnType:A,getter:j(P,F),getterContext:G,setterArgumentType:Z,setter:j(H,lt),setterContext:dt})}var og=function(_,v){_>>>=0,v>>>=0,v=it(v),rt(_,{isVoid:!0,name:v,fromWireType:()=>{},toWireType:(A,P)=>{}})};function lg(_,v){_>>>=0,v>>>=0,_=Fe.toValue(_),v=Fe.toValue(v),_.set(v)}var Hc=[],cg=_=>{var v=Hc.length;return Hc.push(_),v},hg=(_,v)=>{for(var A=new Array(_),P=0;P<_;++P)A[P]=sn(U[v+P*4>>>2>>>0],`parameter ${P}`);return A},ug=(_,v,A)=>{var P=[],F=_(P,A);return P.length&&(U[v>>>2>>>0]=Fe.toHandle(P)),F},fg={},gf=_=>{var v=fg[_];return v===void 0?it(_):v},dg=function(_,v,A){v>>>=0;var P=8,[F,...G]=hg(_,v),Z=F.toWireType.bind(F),H=G.map(Mt=>Mt.readValueFromPointer.bind(Mt));_--;var lt=new Array(_),dt=(Mt,Bt,zt,Ht)=>{for(var Kt=0,oe=0;oe<_;++oe)lt[oe]=H[oe](Ht+Kt),Kt+=P;var ue;switch(A){case 0:ue=Fe.toValue(Mt).apply(null,lt);break;case 2:ue=Reflect.construct(Fe.toValue(Mt),lt);break;case 3:ue=lt[0];break;case 1:ue=Fe.toValue(Mt)[gf(Bt)](...lt);break}return ug(Z,zt,ue)},_t=`methodCaller<(${G.map(Mt=>Mt.name)}) => ${F.name}>`;return cg(An(_t,dt))};function pg(_,v){return _>>>=0,v>>>=0,_=Fe.toValue(_),v=Fe.toValue(v),_==v}function mg(_,v){return _>>>=0,v>>>=0,_=Fe.toValue(_),v=Fe.toValue(v),Fe.toHandle(_[v])}function gg(_){_>>>=0,_>9&&(tn[_+1]+=1)}function _g(_,v,A,P,F){return _>>>=0,v>>>=0,A>>>=0,P>>>=0,F>>>=0,Hc[_](v,A,P,F)}function vg(_){return _>>>=0,Fe.toHandle(gf(_))}function xg(){return Fe.toHandle({})}function yg(_){_>>>=0;var v=Fe.toValue(_);Ue(v),Se(_)}function Mg(_,v,A){_>>>=0,v>>>=0,A>>>=0,_=Fe.toValue(_),v=Fe.toValue(v),A=Fe.toValue(A),_[v]=A}var Sg=()=>4294901760,bg=(_,v)=>Math.ceil(_/v)*v,wg=_=>{var v=oo.buffer.byteLength,A=(_-v+65535)/65536|0;try{return oo.grow(A),Q(),1}catch{}};function Tg(_){_>>>=0;var v=B.length,A=Sg();if(_>A)return!1;for(var P=1;P<=4;P*=2){var F=v*(1+.2/P);F=Math.min(F,_+100663296);var G=Math.min(A,bg(Math.max(_,F),65536)),Z=wg(G);if(Z)return!0}return!1}var Ag=(_,v)=>{if(Dr)for(var A=_;A<_+v;A++){var P=z(A);P&&Dr.set(P,A)}},Dr,Eg=_=>(Dr||(Dr=new WeakMap,Ag(0,Js.length)),Dr.get(_)||0),Wc=[],Cg=()=>Wc.length?Wc.pop():Js.grow(1),Xc=(_,v)=>Js.set(_,v),_f=_=>{let v=_.length;return[v%128|128,v>>7,..._]},Rg={i:127,p:127,j:126,f:125,d:124,e:111},vf=_=>_f(Array.from(_,v=>{var A=Rg[v];return A})),Pg=(_,v)=>{var A=Uint8Array.of(0,97,115,109,1,0,0,0,1,..._f([1,96,...vf(v.slice(1)),...vf(v[0]==="v"?"":v[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),P=new WebAssembly.Module(A),F=new WebAssembly.Instance(P,{e:{f:_}}),G=F.exports.f;return G},xf=(_,v)=>{var A=Eg(_);if(A)return A;var P=Cg();try{Xc(P,_)}catch(G){if(!(G instanceof TypeError))throw G;var F=Pg(_,v);Xc(P,F)}return Dr.set(_,P),P},yf=_=>{Dr.delete(z(_)),Xc(_,null),Wc.push(_)};if(fe(),Gc(),e.noExitRuntime&&(Zn=e.noExitRuntime),e.print&&(p=e.print),e.printErr&&(M=e.printErr),e.wasmBinary&&(C=e.wasmBinary),e.arguments&&(l=e.arguments),e.thisProgram&&(c=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.addFunction=xf,e.removeFunction=yf;var Mf,qc,Wi,Ig,Dg,oo,Js;function Lg(_){Mf=_.L,qc=_.N,Wi=_.O,Ig=oo=_.J,Dg=Js=_.M}var Ng={q:V,C:kn,l:gt,x:kt,F:N,i:Ft,k:je,a:Ne,I:mn,D:os,A:be,z:jn,w:an,c:oi,j:ao,n:Gm,d:Hm,o:Xm,E:Jm,s:rg,m:sg,h:ag,G:og,r:lg,g:dg,b:Se,p:pg,H:mg,y:gg,f:_g,t:vg,u:xg,e:yg,v:Mg,B:Tg};function Ug(_){_=Object.assign({},_);var v=P=>F=>P(F)>>>0,A=P=>()=>P()>>>0;return _.L=v(_.L),_.N=v(_.N),_._emscripten_stack_alloc=v(_._emscripten_stack_alloc),_.emscripten_stack_get_current=A(_.emscripten_stack_get_current),_}function Fg(){ut();function _(){e.calledRun=!0,!E&&(wt(),T?.(e),e.onRuntimeInitialized?.(),Nt())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),_()},1)):_()}var Lr;return Lr=await jt(),Fg(),ot?t=e:t=new Promise((_,v)=>{T=_,y=v}),t}var bf=zg;var on=Uint8Array,Qn=Uint16Array,eh=Int32Array,lo=new on([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),co=new on([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),jc=new on([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Cf=function(i,t){for(var e=new Qn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new eh(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},Rf=Cf(lo,2),Pf=Rf.b,Jc=Rf.r;Pf[28]=258,Jc[258]=28;var If=Cf(co,0),kg=If.b,wf=If.r,Kc=new Qn(32768);for(Ae=0;Ae<32768;++Ae)Xi=(Ae&43690)>>1|(Ae&21845)<<1,Xi=(Xi&52428)>>2|(Xi&13107)<<2,Xi=(Xi&61680)>>4|(Xi&3855)<<4,Kc[Ae]=((Xi&65280)>>8|(Xi&255)<<8)>>1;var Xi,Ae,Ei=(function(i,t,e){for(var n=i.length,r=0,s=new Qn(t);r<n;++r)i[r]&&++s[i[r]-1];var a=new Qn(t);for(r=1;r<t;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(e){o=new Qn(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=t-i[r],f=a[i[r]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Kc[f]>>l]=c}else for(o=new Qn(n),r=0;r<n;++r)i[r]&&(o[r]=Kc[a[i[r]-1]++]>>15-i[r]);return o}),dr=new on(288);for(Ae=0;Ae<144;++Ae)dr[Ae]=8;var Ae;for(Ae=144;Ae<256;++Ae)dr[Ae]=9;var Ae;for(Ae=256;Ae<280;++Ae)dr[Ae]=7;var Ae;for(Ae=280;Ae<288;++Ae)dr[Ae]=8;var Ae,ia=new on(32);for(Ae=0;Ae<32;++Ae)ia[Ae]=5;var Ae,Vg=Ei(dr,9,0),Gg=Ei(dr,9,1),Hg=Ei(ia,5,0),Wg=Ei(ia,5,1),$c=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},mi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Yc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},nh=function(i){return(i+7)/8|0},ra=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new on(i.subarray(t,e))};var Xg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ln=function(i,t,e){var n=new Error(t||Xg[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ln),!e)throw n;return n},Df=function(i,t,e,n){var r=i.length,s=n?n.length:0,a=r*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,f=t.p||0,u=t.b||0,m=t.l,g=t.d,x=t.m,d=t.n;if(!r||h&&!m)return o?new on(0):e.subarray(0,t.b||0);o&&(e=new on(r*3));var p=function(jt){var xe=e.length;if(jt>xe){var we=new on(Math.max(xe*2,jt));we.set(e),e=we}};do{if(!m){h=mi(i,f,1);var M=mi(i,f+1,3);if(f+=3,M)if(M==1)m=Gg,g=Wg,x=9,d=5;else if(M==2){var T=mi(i,f,31)+257,y=mi(i,f+10,15)+4,w=T+mi(i,f+5,31)+1;f+=14;for(var B=new on(w),I=new on(19),k=0;k<y;++k)I[jc[k]]=mi(i,f+k*3,7);f+=y*3;for(var W=$c(I),U=(1<<W)-1,X=Ei(I,W,1),k=0;k<w;){var K=X[mi(i,f,U)];f+=K&15;var C=K>>4;if(C<16)B[k++]=C;else{var et=0,q=0;for(C==16?(q=3+mi(i,f,3),f+=2,et=B[k-1]):C==17?(q=3+mi(i,f,7),f+=3):C==18&&(q=11+mi(i,f,127),f+=7);q--;)B[k++]=et}}var ot=B.subarray(0,T),Q=B.subarray(T);x=$c(ot),d=$c(Q),m=Ei(ot,x,1),g=Ei(Q,d,1)}else Ln(1);else{var C=nh(f)+4,E=i[C-4]|i[C-3]<<8,D=C+E;if(D>r){l&&Ln(0);break}c&&p(u+E),e.set(i.subarray(C,Math.min(D,C+e.length-u)),u),t.b=u+=E,t.p=f=D*8,t.f=h;continue}if(f>a){l&&Ln(0);break}}c&&p(u+131072);for(var ut=(1<<x)-1,wt=(1<<d)-1,Nt=f;;Nt=f){var et=m[Yc(i,f)&ut],Qt=et>>4;if(f+=et&15,f>a){l&&Ln(0);break}if(et||Ln(2),Qt<256)e[u++]=Qt;else if(Qt==256){Nt=f,m=null;break}else{var nt=Qt-254;if(Qt>264){var k=Qt-257,xt=lo[k];nt=mi(i,f,(1<<xt)-1)+Pf[k],f+=xt}var Ut=g[Yc(i,f)&wt],qt=Ut>>4;Ut||Ln(3),f+=Ut&15;var Q=kg[qt];if(qt>3){var xt=co[qt];Q+=Yc(i,f)&(1<<xt)-1,f+=xt}if(f>a){l&&Ln(0);break}c&&p(u+131072);var Ct=u+nt;if(u<Q){var ie=s-Q,Oe=Math.min(Q,Ct);for(ie+u<0&&Ln(3);u<Oe;++u)e[u]=n[ie+u]}for(;u<Ct;++u)e[u]=e[u-Q]}}t.l=m,t.p=Nt,t.b=u,t.f=h,m&&(h=1,t.m=x,t.d=g,t.n=d)}while(!h&&(c||u<e.length));return u!=e.length&&o?ra(e,0,u):e.subarray(0,u)},qi=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},ta=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},Zc=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var r=e.length,s=e.slice();if(r<=1){var a=r&&e[0].s,o=new on(a+1);return o[a]=1,{t:o,l:1}}e.sort(function(T,y){return T.f-y.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,f=1,u=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};f!=r-1;)l=e[e[h].f<e[u].f?h++:u++],c=e[h!=f&&e[h].f<e[u].f?h++:u++],e[f++]={s:-1,f:l.f+c.f,l,r:c};for(var m=s[0].s,n=1;n<r;++n)s[n].s>m&&(m=s[n].s);var g=new Qn(m+1),x=Qc(e[f-1],g,0);if(x>t){var n=0,d=0,p=x-t,M=1<<p;for(s.sort(function(y,w){return g[w.s]-g[y.s]||y.f-w.f});n<r;++n){var C=s[n].s;if(g[C]>t)d+=M-(1<<x-g[C]),g[C]=t;else break}for(d>>=p;d>0;){var E=s[n].s;g[E]<t?d-=1<<t-g[E]++-1:++n}for(;n>=0&&d;--n){var D=s[n].s;g[D]==t&&(--g[D],++d)}x=t}return{t:new on(g),l:x}},Qc=function(i,t,e){return i.s==-1?Math.max(Qc(i.l,t,e+1),Qc(i.r,t,e+1)):t[i.s]=e},Tf=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Qn(++t),n=0,r=i[0],s=1,a=function(l){e[n++]=l},o=1;o<=t;++o)if(i[o]==r&&o!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=i[o]}return{c:e.subarray(0,n),n:t}},ea=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},Lf=function(i,t,e){var n=e.length,r=nh(t+2);i[r]=n,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=e[s];return(r+4+n)*8},Af=function(i,t,e,n,r,s,a,o,l,c,h){qi(t,h++,e),++r[256];for(var f=Zc(r,15),u=f.t,m=f.l,g=Zc(s,15),x=g.t,d=g.l,p=Tf(u),M=p.c,C=p.n,E=Tf(x),D=E.c,T=E.n,y=new Qn(19),w=0;w<M.length;++w)++y[M[w]&31];for(var w=0;w<D.length;++w)++y[D[w]&31];for(var B=Zc(y,7),I=B.t,k=B.l,W=19;W>4&&!I[jc[W-1]];--W);var U=c+5<<3,X=ea(r,dr)+ea(s,ia)+a,K=ea(r,u)+ea(s,x)+a+14+3*W+ea(y,I)+2*y[16]+3*y[17]+7*y[18];if(l>=0&&U<=X&&U<=K)return Lf(t,h,i.subarray(l,l+c));var et,q,ot,Q;if(qi(t,h,1+(K<X)),h+=2,K<X){et=Ei(u,m,0),q=u,ot=Ei(x,d,0),Q=x;var ut=Ei(I,k,0);qi(t,h,C-257),qi(t,h+5,T-1),qi(t,h+10,W-4),h+=14;for(var w=0;w<W;++w)qi(t,h+3*w,I[jc[w]]);h+=3*W;for(var wt=[M,D],Nt=0;Nt<2;++Nt)for(var Qt=wt[Nt],w=0;w<Qt.length;++w){var nt=Qt[w]&31;qi(t,h,ut[nt]),h+=I[nt],nt>15&&(qi(t,h,Qt[w]>>5&127),h+=Qt[w]>>12)}}else et=Vg,q=dr,ot=Hg,Q=ia;for(var w=0;w<o;++w){var xt=n[w];if(xt>255){var nt=xt>>18&31;ta(t,h,et[nt+257]),h+=q[nt+257],nt>7&&(qi(t,h,xt>>23&31),h+=lo[nt]);var Ut=xt&31;ta(t,h,ot[Ut]),h+=Q[Ut],Ut>3&&(ta(t,h,xt>>5&8191),h+=co[Ut])}else ta(t,h,et[xt]),h+=q[xt]}return ta(t,h,et[256]),h+q[256]},qg=new eh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),$g=new on(0),Yg=function(i,t,e,n,r,s){var a=s.z==null?i.length:s.z,o=new on(n+a+5*(1+Math.ceil(a/7e3))+r),l=o.subarray(n,o.length-r),c=s.l,h=(s.r||0)&7,f=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var u=qg[t-1],m=u>>13,g=u&8191,x=(1<<e)-1,d=s.p||new Qn(32768),p=s.h||new Qn(x+1),M=Math.ceil(e/3),C=2*M,E=function(Qe){return(i[Qe]^i[Qe+1]<<M^i[Qe+2]<<C)&x},D=new eh(25e3),T=new Qn(288),y=new Qn(32),w=0,B=0,I=s.i||0,k=0,W=f;I+2<a;++I){var U=E(I),X=I&32767,K=p[U];if(d[X]=K,p[U]=X,f<=I){var et=a-I;if((w>7e3||k>24576)&&(et>423||!c)){h=Af(i,l,0,D,T,y,B,k,W,I-W,h),k=w=B=0,W=I;for(var q=0;q<286;++q)T[q]=0;for(var q=0;q<30;++q)y[q]=0}var ot=2,Q=0,ut=g,wt=X-K&32767;if(et>2&&U==E(I-wt))for(var Nt=Math.min(m,et)-1,Qt=Math.min(32767,I),nt=Math.min(258,et);wt<=Qt&&--ut&&X!=K;){if(i[I+ot]==i[I+ot-wt]){for(var xt=0;xt<nt&&i[I+xt]==i[I+xt-wt];++xt);if(xt>ot){if(ot=xt,Q=wt,xt>Nt)break;for(var Ut=Math.min(wt,xt-2),qt=0,q=0;q<Ut;++q){var Ct=I-wt+q&32767,ie=d[Ct],Oe=Ct-ie&32767;Oe>qt&&(qt=Oe,K=Ct)}}}X=K,K=d[X],wt+=X-K&32767}if(Q){D[k++]=268435456|Jc[ot]<<18|wf[Q];var jt=Jc[ot]&31,xe=wf[Q]&31;B+=lo[jt]+co[xe],++T[257+jt],++y[xe],f=I+ot,++w}else D[k++]=i[I],++T[i[I]]}}for(I=Math.max(I,f);I<a;++I)D[k++]=i[I],++T[i[I]];h=Af(i,l,c,D,T,y,B,k,W,I-W,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=p,s.p=d,s.i=I)}else{for(var we=Math.max(a,f+c),I=f;I<we;I+=65535){var he=I+65535;he>=a&&(l[h/8|0]=c,he=a),h=Lf(l,h+1,i.subarray(I,he))}s.i=a}return ra(o,0,n+nh(h)+r)};var Zg=function(i,t,e,n,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),a=new on(s.length+i.length);a.set(s),a.set(i,s.length),i=a,r.w=s.length}return Yg(i,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,r)};var Ai=function(i,t){return i[t]|i[t+1]<<8},li=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},na=function(i,t){return li(i,t)+li(i,t+4)*4294967296};var jg=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Ln(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Jg=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Nf(i,t){return Zg(i,t||{},0,0)}function ih(i,t){return Df(i,{i:2},t&&t.out,t&&t.dictionary)}function Uf(i,t){var e=jg(i),n=i.length-e-8,r=Jg(i);return(n<0||r>n*1032)&&Ln(6,"invalid gzip data"),Df(i.subarray(e,-8),{i:2},t&&t.out||new on(r),t&&t.dictionary)}var Ef=typeof TextEncoder<"u"&&new TextEncoder,th=typeof TextDecoder<"u"&&new TextDecoder,Kg=0;try{th.decode($g,{stream:!0}),Kg=1}catch{}var Qg=function(i){for(var t="",e=0;;){var n=i[e++],r=(n>127)+(n>223)+(n>239);if(e+r>i.length)return{s:t,r:ra(i,e-1)};r?r==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}};function Ff(i,t){if(t){for(var e=new on(i.length),n=0;n<i.length;++n)e[n]=i.charCodeAt(n);return e}if(Ef)return Ef.encode(i);for(var r=i.length,s=new on(i.length+(i.length>>1)),a=0,o=function(h){s[a++]=h},n=0;n<r;++n){if(a+5>s.length){var l=new on(a+8+(r-n<<1));l.set(s),s=l}var c=i.charCodeAt(n);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|i.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return ra(s,0,a)}function ls(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(th)return th.decode(i);var r=Qg(i),s=r.s,e=r.r;return e.length&&Ln(8),s}}var t0=function(i,t){return t+30+Ai(i,t+26)+Ai(i,t+28)},e0=function(i,t,e){return t?ls(i):e?e(i):ls(i,!0)},n0=function(i){return new Date((i>>25)+1980,(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(i&31)<<1)},i0=function(i,t,e){var n=Ai(i,t+28),r=Ai(i,t+30),s=e0(i.subarray(t+46,t+46+n),Ai(i,t+8)&2048,e),a=t+46+n,o=r0(i,a,r,li(i,t+20),li(i,t+24),li(i,t+42)),l=o[0],c=o[1],h=o[2];return[Ai(i,t+10),n0(li(i,t+12)),l,c,s,a+r+Ai(i,t+32),li(i,t+38),h]},r0=function(i,t,e,n,r,s){var a=n==4294967295,o=r==4294967295,l=s==4294967295,c=t+e,h=a+o+l;if(h){for(;t+4<c;t+=4+Ai(i,t+2))if(Ai(i,t)==1)return[a?na(i,t+4+8*o):n,o?na(i,t+4):r,l?na(i,t+4+8*(o+a)):s,1]}return[n,r,s,0]};function Of(i,t){for(var e=Object.create(null),n=i.length,r=n-22;li(i,r)!=101010256;--r)(r<0||n-r>65558)&&Ln(13);var s=Ai(i,r+8),a=li(i,r+16);if(li(i,r-20)==117853008){var o=na(i,r-12);li(i,o)==101075792&&(s=li(i,o+32),a=na(i,o+48))}if(!s)return e;for(var l=t&&t.filter,c=t&&t.filenameDecoder,h=0;h<s;++h){var f=i0(i,a,c),u=f[0],m=f[1],g=f[2],x=f[3],d=f[4],p=f[5],M=f[6],C=f[7],E=t0(i,C);a=p,(a>n||E+g>n||u==8&&x>g*1032)&&Ln(13),(!l||l({name:d,compression:u,mtime:m,attrs:M,size:g,originalSize:x}))&&(u?u==8?e[d]=ih(i.subarray(E,E+g),{out:new on(x)}):Ln(14,"unknown compression type "+u):e[d]=ra(i,E,E+g))}return e}var ze=null,ke=null,cs=null,$i=null,rh=i=>($i&&i&&(i instanceof ze||i instanceof ke)&&$i.push(i),i);function ho(i){for(let t of Object.getOwnPropertyNames(i)){if(["constructor","delete","deleteLater","isDeleted","clone","isAliasOf","length","name","prototype"].includes(t)||t.startsWith("_")||t.startsWith("$"))continue;let e=Object.getOwnPropertyDescriptor(i,t);if(!e||typeof e.value!="function"||!e.writable)continue;let n=e.value;i[t]=function(...r){let s=n.apply(this,r);return Array.isArray(s)?s.forEach(rh):rh(s),s}}}var kf=i=>{let t=globalThis.__pre,e=i.split("/").pop(),n=t&&t[e];return n?(delete t[e],n.catch(()=>fetch(i))):fetch(i)};async function s0(i,t){let e=await kf(i);if(!e.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F \u0444\u0430\u0439\u043B "+i);let n,r=+e.headers.get("content-length")||0;if(t&&e.body&&e.body.getReader){let s=e.body.getReader(),a=[],o=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;a.push(h),o+=h.length,t(r?Math.min(1,o/r):0)}n=new Uint8Array(o);let l=0;for(let c of a)n.set(c,l),l+=c.length}else n=new Uint8Array(await e.arrayBuffer());return n[0]===31&&n[1]===139&&(n=Uf(n)),n}var Bf=null;function Vf(i,t){return Bf||(Bf=(async()=>{let e=await s0(i+"manifold.bin",t),n=await bf({wasmBinary:e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)});n.setup&&n.setup(),ze=n.Manifold,ke=n.CrossSection,cs=n.Mesh,ho(ze),ho(ze.prototype),ho(ke),ho(ke.prototype)})())}function fo(i){let t=$i;$i=[];let e;try{e=i()}finally{let n=$i;$i=t;let r=new Set(Array.isArray(e)?e:[e]);for(let s of n)if(r.has(s))t&&t.push(s);else if(!(s.isDeleted&&s.isDeleted()))try{s.delete()}catch{}}return e}function po(i){let t=$i;$i=null;try{return fo(i)}finally{$i=t}}var _n=i=>ke.nonZero(i),Gf=i=>ke.evenOdd(i),aa=i=>rh(new ze(i));function sh(i){if(i.isEmpty())return i;let t=i.boundingBox();return i.translate(-(t.min[0]+t.max[0])/2,-(t.min[1]+t.max[1])/2,-t.min[2])}var uo=1,Yi=()=>uo<1;function ah(i){uo=i}var Ci=i=>Math.max(16,Math.min(144,Math.ceil(Math.PI/Math.acos(Math.max(.2,1-.035/Math.max(i,.2)))/4*uo)*4),uo<1?0:20);function mo(i,t,e=!1,n=0){let r=i.length/3/t,s=e?r:r-1,a=e?i:new Float32Array(i.length+6),o=new Uint32Array((s*2+(e?0:2))*t*3),l=0;e||(a.set(i),[0,(r-1)*t].forEach((c,h)=>{for(let f=0;f<3;f++){let u=0;for(let m=0;m<t;m++)u+=i[(c+m)*3+f];a[i.length+h*3+f]=u/t}}));for(let c=0;c<s;c++){let h=c===r-1,f=h?0:(c+1)*t,u=h?(n%t+t)%t:0;for(let m=0;m<t;m++){let g=c*t+m,x=c*t+(m+1)%t,d=f+(m+1+u)%t,p=f+(m+u)%t;o[l++]=g,o[l++]=x,o[l++]=d,o[l++]=g,o[l++]=d,o[l++]=p}}if(!e){let c=r*t,h=(r-1)*t;for(let f=0;f<t;f++){let u=(f+1)%t;o[l++]=c,o[l++]=u,o[l++]=f,o[l++]=c+1,o[l++]=h+f,o[l++]=h+u}}return aa(new cs({numProp:3,vertProperties:a,triVerts:o}))}var rn=i=>ke.circle(i,Ci(i));function Mn(i,t,e){return e=Math.min(e,i/2-.02,t/2-.02),e<.08?ke.square([i,t],!0):ke.square([i-2*e,t-2*e],!0).offset(e,"Round",2,Ci(e))}var go=(i,t,e)=>Yi()?ze.union([i,e(0).translate(0,0,t+.002)]):i.add(e(t));function gi(i,t,e=.6){return e=Math.min(e,t/3),e<.1?i.extrude(t):ze.hull([i.extrude(t-2*e).translate(0,0,e),i.offset(-e,"Miter",2).extrude(t)])}var Zi=(i,t)=>_n([i]).revolve(Ci(t||Math.max(...i.map(e=>e[0])))),ci=(i,t)=>ze.cylinder(t,i,i,Ci(i));function oa(i,t){let e=ke.circle(t/2,20),n=[];for(let r=1;r<i.length;r++)n.push(ke.hull([e.translate(i[r-1]),e.translate(i[r])]));return ke.union(n)}function Hf(i,t){let e=ze.sphere(t,16),n=[];for(let r=1;r<i.length;r++)n.push(ze.hull([e.translate(i[r-1]),e.translate(i[r])]));return ze.union(n)}var Ur=(i,t,e,n,r,s=24)=>Array.from({length:s+1},(a,o)=>{let l=(n+(r-n)*o/s)*Math.PI/180;return[i+e*Math.cos(l),t+e*Math.sin(l)]}),Nr={},zf={};function _o(i,t){return Nr[i]?Promise.resolve(Nr[i]):zf[i]||(zf[i]=kf(t+"font-"+i+".json").then(e=>e.json()).then(e=>Nr[i]=e))}var Wf=i=>!!Nr[i],sa=new Map;function vo(i,t,e){let n=(Nr[e]?e:"rubik")+"|"+i,r=sa.get(n);if(r===void 0){if(r=po(()=>a0(i,10,e)),sa.size>40)for(let[s,a]of[...sa].slice(0,20))a&&a.delete(),sa.delete(s);sa.set(n,r)}return r&&r.scale(t/10)}function a0(i,t,e){let n=Nr[e]||Nr.rubik,r=t/n.cap,s=[],a=0;for(let o of String(i)){let l=n.g[o]||n.g[" "];for(let c=1;c<l.length;c++){let h=l[c],f=[],u=0,m=0;for(let g=0;g<h.length;g+=2)u+=h[g],m+=h[g+1],f.push([a+u*r,m*r]);s.push(f)}a+=l[0]*r}return s.length?_n(s):null}function oh(i,t,e,n){let r=vo(i,10,n);if(!r)return null;let s=r.bounds(),a=s.max[0]-s.min[0],o=Math.max(s.max[1]-s.min[1],7),l=Math.min(t/a,e/o);return r.translate(-(s.min[0]+s.max[0])/2,-(s.min[1]+s.max[1])/2).scale(l)}function xo(i,t=8){let e=[],n=r=>i[Math.max(0,Math.min(i.length-1,r))];for(let r=0;r<i.length-1;r++)for(let s=0;s<t;s++){let a=s/t,o=n(r-1),l=n(r),c=n(r+1),h=n(r+2);e.push(l.map((f,u)=>.5*(2*l[u]+(c[u]-o[u])*a+(2*o[u]-5*l[u]+4*c[u]-h[u])*a*a+(3*l[u]-o[u]-3*c[u]+h[u])*a**3)))}return e.push(i[i.length-1]),e}var St=(i,t,e,n,r,s=1,a="\u043C\u043C")=>({k:i,n:t,min:e,max:n,d:r,step:s,u:a}),Ri=(i,t,e=!1)=>({k:i,n:t,d:e,type:"bool"}),yo={k:"f",n:"\u0428\u0440\u0438\u0444\u0442",d:"rubik",type:"sel",o:[["rubik","\u0420\u043E\u0432\u043D\u044B\u0439"],["comfortaa","\u041A\u0440\u0443\u0433\u043B\u044B\u0439"],["lobster","\u0420\u0443\u043A\u043E\u043F\u0438\u0441\u043D\u044B\u0439"]]},Mo=(i,t=24)=>({k:"s",n:"\u041D\u0430\u0434\u043F\u0438\u0441\u044C",d:i,type:"text",max:t}),He=Math.PI,Xf=(i,t,e=90)=>Array.from({length:i},(n,r)=>{let s=(e+360*r/i)*He/180;return[t*Math.cos(s),t*Math.sin(s)]});function qf(i,t,e){return Array.from({length:i*2},(n,r)=>{let s=r%2?t*e:t,a=He/2+He*r/i;return[s*Math.cos(a),s*Math.sin(a)]})}function lh(i){let t=[];for(let e=0;e<96;e++){let n=2*He*e/96;t.push([-16*Math.sin(n)**3,13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n)])}return _n([t]).offset(.5,"Round",2,24).scale(i/33)}var Fr=i=>i.rotate(90,0,0);function o0(i,t){let e=t/(i+2),n=e*i/2,r=n*Math.cos(He/9),s=t/2,a=Math.max(n-1.25*e,n*.4),o=u=>Math.tan(u)-u,l=u=>Math.max(.06/i,He/(2*i)+o(He/9)-o(Math.acos(Math.min(1,r/u)))),c=Math.max(r,a),h=[],f=6;for(let u=0;u<i;u++){let m=2*He*u/i,g=(x,d)=>h.push([x*Math.cos(d),x*Math.sin(d)]);a<c-.001&&g(a,m-l(c));for(let x=0;x<=f;x++){let d=c+(s-c)*x/f;g(d,m-l(d))}for(let x=f;x>=0;x--){let d=c+(s-c)*x/f;g(d,m+l(d))}a<c-.001&&g(a,m+l(c))}return{cs:_n([h]),root:a}}var $f=(i,t,e,n)=>e-n*.55*(1-Math.max(0,Math.min(1,(Math.abs(2*i/t-1)-.1)/.78))),Yf=(i,t)=>{let e=i/t;return Math.ceil(e*(Yi()?Math.max(5,Math.min(10,220/e)):Math.max(10,Math.min(20,800/e))))};function Zf(i,t,e,n,r){let s=e*(.8+.13*Math.min(1,Math.min(n,r-n)/(e*.07)));for(let a=0;a<t;a++){let o=2*He*a/t,l=Math.min(s,e*.92*Math.cos(He/6)/Math.cos(o%(He/3)-He/6));i.push(l*Math.cos(o),l*Math.sin(o),n)}}var jf=(i,t)=>[0,.035,.07].map(e=>e*i).concat([.07,.035,0].map(e=>t-e*i)),So={keychain:"#FF6FA8",plate:"#2D6BEA",box:"#FFD028",organizer:"#35B36B",bracket:"#8B63E6",bush:"#E5342B",gear:"#FFD028",hook:"#19B9C6",cap:"#35B36B",knob:"#FF6FA8",stand:"#2D6BEA",vase:"#8B63E6",bolt:"#FFD028",clip:"#FF6FA8",cutter:"#E5342B",cube:"#2D6BEA",cyl:"#FFD028",ball:"#E5342B",tube:"#35B36B",cone:"#8B63E6",ring:"#19B9C6",prism:"#FFD028",wedge:"#FF6FA8",star:"#FFD028",heart:"#E5342B",dome:"#2D6BEA",text:"#8B63E6"},Gn={keychain:{n:"\u0411\u0440\u0435\u043B\u043E\u043A",g:"part",p:[Mo("\u0410\u043D\u044F",16),St("z","\u0412\u044B\u0441\u043E\u0442\u0430 \u0431\u0443\u043A\u0432",8,40,16),St("h","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",2,10,4,.5),{k:"o",n:"\u041E\u0441\u043D\u043E\u0432\u0430",d:"out",type:"sel",o:[["out","\u041F\u043E \u0431\u0443\u043A\u0432\u0430\u043C"],["bar","\u041F\u043B\u0430\u0448\u043A\u0430"],["heart","\u0421\u0435\u0440\u0434\u0446\u0435"],["round","\u041A\u0440\u0443\u0433"]]},yo],make({s:i,z:t,h:e,o:n,f:r}){let s=vo(i||" ",t,r)||ke.square([t,t],!0),a=s.bounds(),o=s.translate(-(a.min[0]+a.max[0])/2,-(a.min[1]+a.max[1])/2),l=a.max[0]-a.min[0],c=a.max[1]-a.min[1],h=e*.6,f,u=o,m;if(n==="bar")f=Mn(l+10,c+9,5),m=[-(l/2+6.5),0];else if(n==="heart"){let C=Math.max(l*1.45+10,c*1.9+10);f=lh(C),u=o.translate(0,C*.06),m=[0,C*.33]}else if(n==="round"){let C=Math.hypot(l,c)/2+4;f=rn(C),m=[0,C+1.5]}else{let C=o.offset(3.2,"Round",2,32);f=ke.union(C.toPolygons().filter(E=>l0(E)>0).map(E=>_n([E]))),f=f.add(Mn(l,Math.min(5,c*.4),2).translate(0,-c/2+Math.min(5,c*.4)/2)),m=[-(l/2+6),0]}let g=rn(5.4).translate(m),x=rn(2.4).translate(m),d=g;(n==="out"||n==="bar")&&(d=ke.hull([g,rn(4).translate([-(l/2-1),0])]));let p=f.add(d).subtract(x),M=u.subtract(rn(4.6).translate(m));return go(p.extrude(h),h,C=>M.extrude(C?e:e-h))}},plate:{n:"\u0422\u0430\u0431\u043B\u0438\u0447\u043A\u0430",g:"part",p:[Mo("\u041A\u0430\u0431\u0438\u043D\u0435\u0442 6",30),St("w","\u0428\u0438\u0440\u0438\u043D\u0430",40,300,140),St("d","\u0412\u044B\u0441\u043E\u0442\u0430",15,150,45),St("h","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",2,10,4,.5),Ri("hole","\u041E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F",!0),yo],make({s:i,w:t,d:e,h:n,hole:r,f:s}){let a=gi(Mn(t,e,Math.min(6,e/5)),n*.65,.5),o=2.2,l=t/2-7,c=oh(i,t-(r?30:14),e*.56,s);return r&&(a=a.subtract(ze.union([ci(o,n*3).translate(-l,0,-n),ci(o,n*3).translate(l,0,-n)]))),c?go(a,n*.65,h=>(r?c.subtract(ke.union([rn(o).translate([-l,0]),rn(o).translate([l,0])])):c).extrude(h?n:n*.35)):a}},box:{n:"\u041A\u043E\u0440\u043E\u0431\u043A\u0430",g:"part",p:[St("w","\u0414\u043B\u0438\u043D\u0430",15,250,90),St("d","\u0428\u0438\u0440\u0438\u043D\u0430",15,250,60),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",8,200,35),St("t","\u0421\u0442\u0435\u043D\u043A\u0430",1.2,6,2,.2),Ri("lid","\u0421 \u043A\u0440\u044B\u0448\u043A\u043E\u0439",!0)],make({w:i,d:t,h:e,t:n,lid:r}){n=Math.min(n,i/4,t/4);let s=Math.min(6,i/5,t/5),a=Math.max(s-n,.6),o=Mn(i,t,s).extrude(e).subtract(Mn(i-2*n,t-2*n,a).extrude(e).translate(0,0,Math.min(n,e/3)));if(r){let c=Mn(i-2*n-.5,t-2*n-.5,a),h=gi(Mn(i,t,s),n).add(c.subtract(c.offset(-1.6,"Round",2,24)).extrude(4).translate(0,0,n));o=o.add(h.translate(0,-(t+8),0))}return o}},organizer:{n:"\u041E\u0440\u0433\u0430\u043D\u0430\u0439\u0437\u0435\u0440",g:"part",p:[St("w","\u0414\u043B\u0438\u043D\u0430",40,300,140),St("d","\u0428\u0438\u0440\u0438\u043D\u0430",30,250,90),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",15,200,55),St("a","\u0421\u0435\u043A\u0446\u0438\u0439 \u0432 \u0434\u043B\u0438\u043D\u0443",1,8,3,1,""),St("b","\u0421\u0435\u043A\u0446\u0438\u0439 \u0432 \u0448\u0438\u0440\u0438\u043D\u0443",1,6,2,1,""),St("t","\u0421\u0442\u0435\u043D\u043A\u0430",1.2,5,2,.2)],make({w:i,d:t,h:e,a:n,b:r,t:s}){let a=(i-s*(n+1))/n,o=(t-s*(r+1))/r,l=[];for(let c=0;c<n;c++)for(let h=0;h<r;h++)l.push(Mn(a,o,3).translate([-i/2+s+a/2+c*(a+s),-t/2+s+o/2+h*(o+s)]));return Mn(i,t,5).extrude(e).subtract(ke.union(l).extrude(e).translate(0,0,s))}},bracket:{n:"\u0423\u0433\u043E\u043B\u043E\u043A",g:"part",p:[St("a","\u041D\u0438\u0436\u043D\u044F\u044F \u043F\u043E\u043B\u043A\u0430",15,150,50),St("b","\u0412\u0435\u0440\u0445\u043D\u044F\u044F \u043F\u043E\u043B\u043A\u0430",15,150,50),St("w","\u0428\u0438\u0440\u0438\u043D\u0430",8,120,30),St("t","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",2,12,4,.5),St("d","\u041E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u0435",0,12,5,.5),Ri("rib","\u0420\u0435\u0431\u0440\u043E \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438",!0)],make({a:i,b:t,w:e,t:n,d:r,rib:s}){let a=Math.min(6,(i-n)/3,(t-n)/3),o=Ur(n+a,n+a,a,270,180,10),l=Fr(_n([[[0,0],[i,0],[i,n],...o,[n,t],[0,t]]]).extrude(e)).translate(0,e/2,0);if(s&&(l=l.add(Fr(_n([[[n*.5,n*.5],[i*.78,n*.9],[n*.9,t*.78]]]).extrude(n)).translate(0,n/2,0))),r>0){let c=Math.min(r/2,e*.4),h=s?e/4+n/4:0,f=s&&e>4*c+n+4?[-h,h]:[0],u=n+(i-n)*.62,m=n+(t-n)*.62,g=[];for(let x of f)g.push(ci(c,n*4).translate(u,x,-n)),g.push(ci(c,n*4).rotate(0,90,0).translate(-n,x,m));l=l.subtract(ze.union(g))}return l}},bush:{n:"\u0412\u0442\u0443\u043B\u043A\u0430",g:"part",p:[St("D","\u0421\u043D\u0430\u0440\u0443\u0436\u0438",4,150,30,.5),St("d","\u0412\u043D\u0443\u0442\u0440\u0438",1,140,14,.5),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",2,150,24,.5),Ri("fl","\u0421 \u0444\u043B\u0430\u043D\u0446\u0435\u043C",!0)],make({D:i,d:t,h:e,fl:n}){let r=i/2,s=Math.min(t/2,r-.8),a=Math.min(.8,e/6,(r-s)/3),o=Zi([[s,0],[r-a,0],[r,a],[r,e-a],[r-a,e],[s+a,e],[s,e-a]]);if(n){let l=Math.max(3,i*.16),c=Math.min(e/3,Math.max(2,e*.14));o=o.add(Zi([[s,0],[r+l-.5,0],[r+l,.5],[r+l,c-.5],[r+l-.5,c],[s,c]]))}return o}},gear:{n:"\u0428\u0435\u0441\u0442\u0435\u0440\u043D\u044F",g:"part",p:[St("z","\u0417\u0443\u0431\u044C\u0435\u0432",8,90,28,1,""),St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",8,200,60,.5),St("h","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",2,60,10,.5),St("d","\u041E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u0435",0,60,8,.5),Ri("hub","\u0421\u043E \u0441\u0442\u0443\u043F\u0438\u0446\u0435\u0439",!0),Ri("win","\u041E\u0431\u043B\u0435\u0433\u0447\u0438\u0442\u044C",!0)],make({z:i,D:t,h:e,d:n,hub:r,win:s}){let a=o0(i,t),o=Math.min(n/2,a.root-1.5),l=a.cs,c=Math.max(o+4,t*.11),h=c+1.5,f=a.root-2.5;if(s&&f-h>5){let g=(f-h)/2,x=(f+h)/2,d=Math.max(3,Math.min(8,Math.floor(2*He*x/(2*g+5)))),p=[];for(let M=0;M<d;M++)p.push(rn(g).translate([x*Math.cos(2*He*M/d),x*Math.sin(2*He*M/d)]));l=l.subtract(ke.union(p))}let u=o>.3?rn(o):null,m=(u?l.subtract(u):l).extrude(e);return r?go(m,e,g=>{let x=gi(rn(Math.min(c,a.root-.5)),g?e*1.7:e*.7,.6);return u?x.subtract(ci(o,e*4).translate(0,0,-e)):x}):m}},hook:{n:"\u041A\u0440\u044E\u0447\u043E\u043A",g:"part",p:[St("l","\u0412\u044B\u043B\u0435\u0442",15,120,42),St("b","\u0412\u044B\u0441\u043E\u0442\u0430",30,180,80),St("w","\u0428\u0438\u0440\u0438\u043D\u0430",8,60,20),St("t","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",3,12,6,.5),St("d","\u041E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u0435",0,10,5,.5)],make({l:i,b:t,w:e,t:n,d:r}){let s=i/2,a=[[n/2,s+n],...Ur(n/2+s,s+n/2,s,180,360,28),[n/2+i,s+n/2+i*.32]],o=Math.max(t,s*2+n+14),l=Fr(oa(a,n).add(Mn(n,o-s*.4,1).translate([n/2,(o+s*.4)/2])).extrude(e)).translate(0,e/2,0);if(r>0){let c=Math.min(r/2,e*.32),h=[];for(let f of[o-8,o-8-Math.max(16,(o-s*2)*.45)])f>s+n*1.6+c&&(h.push(ci(c,n*5).rotate(0,90,0).translate(-n*2,0,f)),h.push(ze.cylinder(n*.5,c,c*2,32).rotate(0,90,0).translate(n*.52,0,f)));h.length&&(l=l.subtract(ze.union(h)))}return l}},cap:{n:"\u0417\u0430\u0433\u043B\u0443\u0448\u043A\u0430",g:"part",p:[St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",8,200,60,.5),St("i","\u041F\u043E\u0441\u0430\u0434\u043A\u0430",4,196,48,.5),St("h","\u0413\u043B\u0443\u0431\u0438\u043D\u0430",3,60,14,.5),St("t","\u0421\u0442\u0435\u043D\u043A\u0430",1.2,6,2.4,.2)],make({D:i,i:t,h:e,t:n}){let r=i/2,s=Math.min(t/2,r-.5),a=Zi([[0,0],[r-1.2,0],[r,1],[r,n],[s-n,n],[0,n]]),o=Zi([[s-n,n*.5],[s,n*.5],[s,n+e*.72],[s+.6,n+e*.8],[s-.3,n+e],[s-n,n+e]]),l=[];for(let c=0;c<4;c++)l.push(ze.cube([i,Math.max(1.6,s*.16),e*2],!0).rotate(0,0,c*45).translate(0,0,n+e*1.25));return a.add(o.subtract(ze.union(l)))}},knob:{n:"\u0420\u0443\u0447\u043A\u0430",g:"part",p:[St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",12,100,42),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",8,80,24),St("d","\u041E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u0435",0,30,6,.5),St("n","\u0413\u0440\u0430\u043D\u0435\u0439",0,24,10,1,"")],make({D:i,h:t,d:e,n}){let r=i/2,s=Math.min(3,t/5),a=Ur(r-s,t-s,s,0,90,8),o=Zi([[0,0],[r*.8,0],[r,t*.22],...a,[r*.55,t],[r*.3,t*.92],[0,t*.92]]);if(n>2){let l=Math.min(r*.5,He*r/n*.62),c=[];for(let h=0;h<n;h++)c.push(ci(l,t*2).translate((r+l*.62)*Math.cos(2*He*h/n),(r+l*.62)*Math.sin(2*He*h/n),-t*.3));o=o.subtract(ze.union(c))}return e>0&&(o=o.subtract(ci(Math.min(e/2,r*.6),t*.7).translate(0,0,-.01))),o}},stand:{n:"\u041F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0430 \u0434\u043B\u044F \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430",short:"\u041F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0430",g:"part",p:[St("w","\u0428\u0438\u0440\u0438\u043D\u0430",30,200,70),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",40,180,90),St("a","\u041D\u0430\u043A\u043B\u043E\u043D",50,80,66,1,"\xB0"),St("t","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",3,8,4,.5)],make({w:i,h:t,a:e,t:n}){let r=He*e/180,s=17,a=s+t/Math.tan(r),o=t,l=a+t*.34,c=n/2;return Fr(ke.union([oa([[c,15],[c,c],[l,c]],n),oa([[s,c],[a,o]],n),oa([[a,o],[l,c]],n)]).extrude(i)).translate(0,i/2,0).subtract(gi(Mn(Math.min(16,i*.3),13,4),n*6,0).translate(8.5+c,0,-n)).subtract(Mn(i*.5,t*.42,6).extrude(i*2).rotate(90,0,90).translate(-i*.2,0,o*.5))}},vase:{n:"\u0412\u0430\u0437\u0430",g:"part",p:[St("D","\u0428\u0438\u0440\u0438\u043D\u0430",30,200,80),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",30,250,130),St("n","\u0413\u0440\u0430\u043D\u0435\u0439",3,16,8,1,""),St("tw","\u0417\u0430\u043A\u0440\u0443\u0442\u043A\u0430",0,180,70,5,"\xB0"),St("t","\u0421\u0442\u0435\u043D\u043A\u0430",1.2,5,2,.2)],make({D:i,h:t,n:e,tw:n,t:r}){let s=i/2,a=e*Math.ceil((Yi()?96:180)/e),o=Yi()?Math.max(12,Math.round(t/8)):Math.max(16,Math.round(t/3)),l=Math.min(r*1.5,t*.3),c=[],h=(f,u)=>{let m=f/t,g=.62+.38*Math.sin(He*(.16+m*.78))+.9*Math.max(0,m-.84)**1.4,x=n*He/180*m;for(let d=0;d<a;d++){let p=2*He*d/a,M=1-.075+.075*Math.cos(e*p),C=u?Math.min(1.5,Math.hypot(1,.075*e*Math.sin(e*p)/M)):0,E=Math.max(s*.12,s*M*g-r*C);c.push(E*Math.cos(p+x),E*Math.sin(p+x),f)}};for(let f=0;f<=o;f++)h(t*f/o);for(let f=o;f>0&&t*f/o>l+.05;f--)h(t*f/o,!0);return h(l,!0),mo(new Float32Array(c),a)}},bolt:{n:"\u0411\u043E\u043B\u0442 \u0441 \u0433\u0430\u0439\u043A\u043E\u0439",short:"\u0411\u043E\u043B\u0442",g:"part",p:[St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",8,60,20),St("l","\u0414\u043B\u0438\u043D\u0430",10,150,40),Ri("nut","\u0421 \u0433\u0430\u0439\u043A\u043E\u0439",!0)],make({D:i,l:t,nut:e}){let n=Math.max(1.8,i*.15),r=i/2,s=i*.62,a=i*.8,o=Yi()?24:48,l=[];for(let g of jf(i,s))Zf(l,o,i,g,s);let c=Yf(t,n);for(let g=0;g<=c;g++){let x=t*g/c,d=2*He*x/n,p=r+1-(1+n*.6)*Math.max(0,x-t+n*.7)/(n*.7);for(let M=0;M<o;M++){let C=2*He*M/o+d,E=Math.min(p,$f(M,o,r,n));l.push(E*Math.cos(C),E*Math.sin(C),s+x)}}let h=mo(new Float32Array(l),o);if(!e)return h;let f=[],u=Yf(a,n),m=g=>g<n*.7?r+.3-(.3+n*.4)*g/(n*.7):0;for(let g of jf(i,a))Zf(f,o,i,g,a);for(let g=0;g<=u;g++){let x=a*(1-g/u),d=2*He*(x-a)/n;for(let p=0;p<o;p++){let M=2*He*p/o+d,C=Math.max($f(p,o,r+.25,n),m(x),m(a-x));f.push(C*Math.cos(M),C*Math.sin(M),x)}}return ze.union([h,mo(new Float32Array(f),o,!0,-Math.round(a/n*o)).translate(i*1.95,-i*.35,0)])}},cup:{n:"\u041A\u0443\u0431\u043E\u043A",g:"old",p:[Mo("1 \u043C\u0435\u0441\u0442\u043E",18),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",80,260,170),Ri("ear","\u0421 \u0440\u0443\u0447\u043A\u0430\u043C\u0438",!0),yo],make({s:i,h:t,ear:e,f:n}){let r=t/170,a=Zi((l=>l.map(([c,h])=>[c*r,h*r]))([[0,29],[25,29],[25,32],...xo([[20,33.5],[12,38],[7.6,47],[7,56],[9.5,63],[17,69],[27,79],[34.5,95],[38.4,118],[40.2,144],[42,169]],5),[42.4,170],[40,170],...xo([[39.6,168],[37.6,142],[35.8,118],[31.8,97],[24.5,83],[13,74.5]],5),[0,72]]));a=a.add(gi(Mn(66*r,66*r,4*r),25*r,1.2*r)).add(gi(Mn(56*r,56*r,4*r),31*r,1*r));let o=oh(i,54*r,11*r,n);if(o&&(a=a.add(Fr(o.extrude(1.6)).translate(0,-33*r+.6,13*r))),e){let l=[];for(let c of[-1,1])l.push(Hf(xo([[37,148],[48,153],[58,149],[61,137],[57,121],[47,108],[34,99]],4).map(([h,f])=>[c*h*r,0,f*r]),3.2*r));a=a.add(ze.union(l))}return a}},clip:{n:"\u041A\u043B\u0438\u043F\u0441\u0430",g:"part",p:[St("d","\u0414\u0438\u0430\u043C\u0435\u0442\u0440 \u0442\u0440\u0443\u0431\u044B",5,80,25,.5),St("w","\u0428\u0438\u0440\u0438\u043D\u0430",6,60,16),St("t","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",2,8,3.5,.5),Ri("ear","\u0421 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435\u043C",!0)],make({d:i,w:t,t:e,ear:n}){let r=i/2,s=r+e,a=s,o=rn(s).subtract(rn(r)).subtract(_n([[[0,0],[s*2,s*1.5],[-s*2,s*1.5]]])),l=Ur(0,0,r+e/2,37,37,0)[0];o=o.add(ke.circle(e*.72,24).translate([l[0]+e*.25,l[1]+e*.1])).add(ke.circle(e*.72,24).translate([-l[0]-e*.25,l[1]+e*.1])).translate([0,a]);let c=n?s*2+26:s*1.5;o=o.add(Mn(c,e,e*.3).translate([0,e/2])).subtract(rn(r).translate([0,a]));let h=Fr(o.extrude(t)).translate(0,t/2,0);if(n)for(let f of[-1,1])h=h.subtract(ci(2.2,e*4).translate(f*(c/2-6.5),0,-e));return h}},cutter:{n:"\u0424\u043E\u0440\u043C\u043E\u0447\u043A\u0430",g:"part",p:[{k:"o",n:"\u0424\u043E\u0440\u043C\u0430",d:"star",type:"sel",o:[["star","\u0417\u0432\u0435\u0437\u0434\u0430"],["heart","\u0421\u0435\u0440\u0434\u0446\u0435"],["tree","\u0401\u043B\u043A\u0430"],["round","\u041A\u0440\u0443\u0433"]]},St("w","\u0420\u0430\u0437\u043C\u0435\u0440",25,160,75),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",8,30,14),St("t","\u0421\u0442\u0435\u043D\u043A\u0430",.8,3,1.2,.1)],make({o:i,w:t,h:e,t:n}){let s=i==="heart"?lh(t):i==="round"?rn(t/2):i==="tree"?_n([[[-.09,-.5],[.09,-.5],[.09,-.34],[.4,-.34],[.2,-.1],[.32,-.1],[.14,.14],[.24,.14],[0,.5],[-.24,.14],[-.14,.14],[-.32,-.1],[-.2,-.1],[-.4,-.34],[-.09,-.34]].map(a=>[a[0]*t,a[1]*t])]).offset(1.2,"Round",2,24):_n([qf(5,t/2,.48)]).offset(1.6,"Round",2,24);return s.offset(n,"Round",2,40).subtract(s).extrude(e).add(s.offset(n+3.4,"Round",2,40).subtract(s).extrude(2))}},cube:{n:"\u041A\u0443\u0431\u0438\u043A",g:"base",p:[St("w","\u0414\u043B\u0438\u043D\u0430",1,300,40),St("d","\u0428\u0438\u0440\u0438\u043D\u0430",1,300,40),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",1,300,40),St("r","\u0421\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u0438\u0435",0,30,3,.5)],make({w:i,d:t,h:e,r:n}){return n>.3?gi(Mn(i,t,n),e,Math.min(n*.4,2)):ze.cube([i,t,e],!0)}},cyl:{n:"\u0426\u0438\u043B\u0438\u043D\u0434\u0440",g:"base",p:[St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",1,300,40),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",1,300,40)],make({D:i,h:t}){return gi(rn(i/2),t,Math.min(.8,i/12,t/8))}},ball:{n:"\u0428\u0430\u0440",g:"base",p:[St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",2,250,44)],make({D:i}){return Zi([[0,0],...Ur(0,i/2,i/2,-90,90,Math.max(20,Ci(i/2)/2)).slice(1,-1),[0,i]])}},tube:{n:"\u0422\u0440\u0443\u0431\u0430",g:"base",p:[St("D","\u0421\u043D\u0430\u0440\u0443\u0436\u0438",3,300,44),St("d","\u0412\u043D\u0443\u0442\u0440\u0438",1,298,32),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",1,300,36)],make({D:i,d:t,h:e}){return rn(i/2).subtract(rn(Math.min(t,i-.8)/2)).extrude(e)}},cone:{n:"\u041A\u043E\u043D\u0443\u0441",g:"base",p:[St("D","\u0421\u043D\u0438\u0437\u0443",1,300,46),St("d","\u0421\u0432\u0435\u0440\u0445\u0443",0,300,0),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",1,300,50)],make({D:i,d:t,h:e}){return ze.cylinder(e,i/2,t/2,Ci(Math.max(i,t)/2))}},ring:{n:"\u041A\u043E\u043B\u044C\u0446\u043E",g:"base",p:[St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",8,250,56),St("t","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",2,80,12,.5)],make({D:i,t}){return t=Math.min(t,i/2-.5),ke.circle(t/2,Ci(t/2)).translate([i/2-t/2,0]).revolve(Ci(i/2))}},prism:{n:"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439",g:"base",p:[St("n","\u0413\u0440\u0430\u043D\u0435\u0439",3,12,6,1,""),St("D","\u0428\u0438\u0440\u0438\u043D\u0430",2,300,46),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",1,300,36),St("k","\u0412\u0435\u0440\u0445",0,100,100,5,"%")],make({n:i,D:t,h:e,k:n}){return _n([Xf(i,t/2,i%2?90:90+180/i)]).extrude(e,0,0,Math.max(0,n/100))}},wedge:{n:"\u041A\u043B\u0438\u043D",g:"base",p:[St("w","\u0414\u043B\u0438\u043D\u0430",1,300,56),St("d","\u0428\u0438\u0440\u0438\u043D\u0430",1,300,40),St("h","\u0412\u044B\u0441\u043E\u0442\u0430",1,300,32)],make({w:i,d:t,h:e}){return Fr(_n([[[0,0],[i,0],[0,e]]]).extrude(t))}},star:{n:"\u0417\u0432\u0435\u0437\u0434\u0430",g:"base",p:[St("n","\u041B\u0443\u0447\u0435\u0439",3,12,5,1,""),St("D","\u0420\u0430\u0437\u043C\u0435\u0440",4,300,60),St("k","\u041F\u043E\u043B\u043D\u043E\u0442\u0430",25,90,48,1,"%"),St("h","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",1,200,10)],make({n:i,D:t,k:e,h:n}){return _n([qf(i,t/2,e/100)]).offset(t*.012,"Round",2,20).extrude(n)}},heart:{n:"\u0421\u0435\u0440\u0434\u0446\u0435",g:"base",p:[St("w","\u0420\u0430\u0437\u043C\u0435\u0440",4,300,56),St("h","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",1,200,10)],make({w:i,h:t}){return lh(i).extrude(t)}},dome:{n:"\u041A\u0443\u043F\u043E\u043B",g:"base",p:[St("D","\u0414\u0438\u0430\u043C\u0435\u0442\u0440",2,250,54)],make({D:i}){return Zi([[0,0],...Ur(0,0,i/2,0,90,Math.max(12,Ci(i/2)/4)).slice(0,-1),[0,i/2]])}},text:{n:"\u0422\u0435\u043A\u0441\u0442",g:"base",p:[Mo("\u0422\u04236",40),St("z","\u0412\u044B\u0441\u043E\u0442\u0430 \u0431\u0443\u043A\u0432",4,150,30),St("h","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",.6,80,8,.2),yo],make({s:i,z:t,h:e,f:n}){let r=vo(i||" ",t,n);return r?r.extrude(e):ze.cube([t,t/4,e])}},draw:{n:"\u0420\u0438\u0441\u0443\u043D\u043E\u043A",g:"own",p:[St("w","\u0428\u0438\u0440\u0438\u043D\u0430",5,300,70),St("h","\u0422\u043E\u043B\u0449\u0438\u043D\u0430",1,150,8,.5),Ri("hollow","\u041F\u0443\u0441\u0442\u043E\u0439 \u0432\u043D\u0443\u0442\u0440\u0438")],make({w:i,h:t,hollow:e,pts:n}){let r=n&&n.length>2?n:Xf(5,1),s=c0(r),a=s.bounds();if(s=s.scale(i/Math.max(.001,a.max[0]-a.min[0])),e){let o=s.offset(-2,"Round",2,24);if(!o.isEmpty())return s.extrude(t).subtract(o.extrude(t).translate(0,0,Math.min(2,t/3)))}return s.extrude(t)}}},l0=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],r=i[(e+1)%i.length];t+=n[0]*r[1]-r[0]*n[1]}return t/2},c0=i=>{let t=_n([i]);return t.area()<0?_n([i.slice().reverse()]):t},ch=i=>Object.fromEntries(Gn[i].p.map(t=>[t.k,t.d]));function h0(i,t,e,n=.5){let r=(c,h)=>c<0||h<0||c>=t||h>=e?0:i[h*t+c],s=new Map,a=c=>Math.round(c[0]*1024)+","+Math.round(c[1]*1024),o=(c,h)=>{let f=a(c);s.has(f)?s.get(f).push([c,h]):s.set(f,[[c,h]])};for(let c=-1;c<e;c++)for(let h=-1;h<t;h++){let f=r(h,c),u=r(h+1,c),m=r(h+1,c+1),g=r(h,c+1),x=f>n|(u>n)<<1|(m>n)<<2|(g>n)<<3;if(!x||x===15)continue;let d=(T,y)=>(n-T)/(y-T),p=[h+d(f,u),c],M=[h+1,c+d(u,m)],C=[h+d(g,m),c+1],E=[h,c+d(f,g)],D=(f+u+m+g)/4>n;({1:()=>o(E,p),2:()=>o(p,M),3:()=>o(E,M),4:()=>o(M,C),5:()=>{D?(o(E,C),o(M,p)):(o(E,p),o(M,C))},6:()=>o(p,C),7:()=>o(E,C),8:()=>o(C,E),9:()=>o(C,p),10:()=>{D?(o(p,E),o(C,M)):(o(p,M),o(C,E))},11:()=>o(C,M),12:()=>o(M,E),13:()=>o(M,p),14:()=>o(p,E)})[x]()}let l=[];for(;s.size;){let[c,h]=s.entries().next().value,f=h.pop();h.length||s.delete(c);let u=[f[0]],m=0;for(;m<4e5;m++){let g=a(f[1]);if(g===c)break;u.push(f[1]);let x=s.get(g);if(!x)break;f=x.pop(),x.length||s.delete(g)}u.length>6&&l.push(u)}return l}var hs=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],r=i[(e+1)%i.length];t+=n[0]*r[1]-r[0]*n[1]}return t/2},u0=(i,t=2)=>{for(let e=0;e<t;e++)i=i.map((n,r)=>{let s=i[(r+i.length-1)%i.length],a=i[(r+1)%i.length];return[(s[0]+2*n[0]+a[0])/4,(s[1]+2*n[1]+a[1])/4]});return i};function Jf(i,t,{holes:e=!0,smooth:n=2,least:r=.0015,one:s=!1}={}){let a=h0(i.mask,i.w,i.h);if(!a.length)return null;let o=Math.max(...a.map(p=>Math.abs(hs(p)))),l=Math.sign(hs(a.reduce((p,M)=>Math.abs(hs(M))>Math.abs(hs(p))?M:p)));a=a.filter(p=>{let M=hs(p);return M*l>0?Math.abs(M)>o*(s?.999:.02):e&&Math.abs(M)>o*r});let c=1e9,h=-1e9,f=1e9,u=-1e9;for(let p of a)for(let M of p)c=Math.min(c,M[0]),h=Math.max(h,M[0]),f=Math.min(f,M[1]),u=Math.max(u,M[1]);let m=t/(h-c),g=(c+h)/2,x=(f+u)/2,d=Gf(a.map(p=>u0(p,n).map(M=>[(M[0]-g)*m,(x-M[1])*m]))).simplify(Math.min(.08,t/900));return d.isEmpty()?null:{c:d,k:m,cx:g,cy:x,H:(u-f)*m}}function En(i,t,e,n){let r=new Float32Array(t*e),s=new Float32Array(t*e);for(let a=0;a<e;a++){let o=0;for(let l=-n;l<=n;l++)o+=i[a*t+Math.max(0,Math.min(t-1,l))];for(let l=0;l<t;l++)r[a*t+l]=o/(2*n+1),o+=i[a*t+Math.min(t-1,l+n+1)]-i[a*t+Math.max(0,l-n)]}for(let a=0;a<t;a++){let o=0;for(let l=-n;l<=n;l++)o+=r[Math.max(0,Math.min(e-1,l))*t+a];for(let l=0;l<e;l++)s[l*t+a]=o/(2*n+1),o+=r[Math.min(e-1,l+n+1)*t+a]-r[Math.max(0,l-n)*t+a]}return s}var la=(i,t,e)=>i<t?t:i>e?e:i;function fh(i){if(i.pre)return i.pre;let{w:t,h:e,gray:n,mask:r}=i,s=t*e,a=En(En(n,t,e,1),t,e,1),o=new Float32Array(s),l=new Float32Array(s),c=new Float32Array(s),h=[],f=0;for(let p=0;p<s;p++)o[p]=a[p]*r[p],r[p]>.5&&(f++,p%3===0&&h.push(a[p]));let u=Math.round(Math.max(t,e)/30),m=En(En(o,t,e,u),t,e,u),g=En(En(r,t,e,u),t,e,u);h.sort((p,M)=>p-M);let x=h[h.length*.03|0]||0,d=h[h.length*.97|0]||1;for(let p=0;p<s;p++){let M=a[p]-m[p]/Math.max(g[p],.05),C=Math.abs(M)-.06;l[p]=C>0?la(Math.sign(M)*C*3.6,-1,1):0,c[p]=la((a[p]-x)/(d-x||1),0,1)}return i.pre={det:En(l,t,e,1),tone:c,full:f>s*.97}}var hh=i=>ke.union(i.toPolygons().filter(t=>hs(t)>0).map(t=>_n([t]))),us=(i,t,e,n,r)=>{n=Math.max(0,Math.min(t-1.001,n)),r=Math.max(0,Math.min(e-1.001,r));let s=n|0,a=r|0,o=n-s,l=r-a,c=a*t+s;return(i[c]*(1-o)+i[c+1]*o)*(1-l)+(i[c+t]*(1-o)+i[c+t+1]*o)*l};function td(i){if(i.puff)return i.puff;let t=Math.max(i.w,i.h)/112,e=Math.max(8,Math.round(i.w/t)),n=Math.max(8,Math.round(i.h/t)),r=new Uint8Array(e*n),s=new Float32Array(e*n);for(let l=0;l<n;l++)for(let c=0;c<e;c++)r[l*e+c]=c>0&&l>0&&c<e-1&&l<n-1&&us(i.mask,i.w,i.h,(c+.5)*t-.5,(l+.5)*t-.5)>.5?1:0;let a=1.9;for(let l=0;l<260;l++)for(let c=1;c<n-1;c++)for(let h=1;h<e-1;h++){let f=c*e+h;r[f]&&(s[f]+=a*((s[f-1]+s[f+1]+s[f-e]+s[f+e]+1)/4-s[f]))}let o=0;for(let l=0;l<s.length;l++)o=Math.max(o,s[l]);for(let l=0;l<s.length;l++)s[l]=Math.max(0,s[l])/(o||1);return i.puff={a:s,w:e,h:n,s:t}}var dh=(i,t,e)=>Math.sqrt(us(i.a,i.w,i.h,(t+.5)/i.s-.5,(e+.5)/i.s-.5));function ed(i,t,e,n,r,s){let a=e+1,o=(e+1)*(n+1),l=new Float32Array(o*6),c=new Uint32Array(e*n*12+(e+n)*12),h=0,f=(g,x)=>x*a+g,u=(g,x,d)=>{c[h++]=g,c[h++]=x,c[h++]=d};for(let g=0;g<=n;g++)for(let x=0;x<=e;x++){let d=f(x,g),p=-i/2+i*x/e,M=t/2-t*g/n;l[d*3]=l[(d+o)*3]=p,l[d*3+1]=l[(d+o)*3+1]=M,l[d*3+2]=r(x,g),l[(d+o)*3+2]=s(x,g)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let d=f(x,g),p=f(x+1,g),M=f(x+1,g+1),C=f(x,g+1);x+g&1?(u(d,C,M),u(d,M,p),u(d+o,M+o,C+o),u(d+o,p+o,M+o)):(u(d,C,p),u(p,C,M),u(d+o,p+o,C+o),u(p+o,M+o,C+o))}let m=[];for(let g=0;g<e;g++)m.push(f(g,n));for(let g=n;g>0;g--)m.push(f(e,g));for(let g=e;g>0;g--)m.push(f(g,0));for(let g=0;g<n;g++)m.push(f(0,g));for(let g=0;g<m.length;g++){let x=m[g],d=m[(g+1)%m.length];u(x,x+o,d+o),u(x,d+o,d)}return aa(new cs({numProp:3,vertProperties:l,triVerts:c}))}function uh(i,t,e,n,r,s){let[a,o,l,c]=s,h=(c-o)/(l-a),f=(h>1.3?150:180)*(Yi()?.5:1),u=Math.max(12,Math.min(230,Math.round(f*h))),m=td(i),{det:g,tone:x,full:d}=fh(i),p=r?-1:1;return ed(t,t*h,f,u,(M,C)=>{let E=a+(l-a)*M/f,D=o+(c-o)*C/u,T=us(g,i.w,i.h,E,D)*p,y=us(x,i.w,i.h,E,D),w=r?1-y:y,B=la(us(i.mask,i.w,i.h,E,D)*1.6-.3,0,1);return e+n*(d?la(.5+T*.22+(w-.5)*.6,0,1):B*la(.34+dh(m,E,D)*.3+T*.2+(w-.5)*.28,.1,1))},()=>0)}var Kf=i=>{let t=i.w,e=i.h,n=0,r=0;for(let s=0;s<i.h;s++)for(let a=0;a<i.w;a++)i.mask[s*i.w+a]>.5&&(t=Math.min(t,a),n=Math.max(n,a),e=Math.min(e,s),r=Math.max(r,s));return n>t?[t,e,n,r]:[0,0,i.w-1,i.h-1]};function nd(i,t){if(!i)return null;let e=t.w;if(t.mode==="relief"){if(t.cut){let l=Jf(i,e,{holes:!1});if(l){let c=Kf(i);return uh(i,e*1.004,t.h,t.r,t.inv,c).intersect(l.c.offset(-.15,"Round",2,16).extrude(t.h+t.r+1))}}if(fh(i).full)return uh(i,e,t.h,t.r,t.inv,[0,0,i.w-1,i.h-1]);let a=Kf(i),o=Math.max(a[2]-a[0],a[3]-a[1])*.09;return uh(i,e,t.h,t.r,t.inv,[Math.max(0,a[0]-o),Math.max(0,a[1]-o),Math.min(i.w-1,a[2]+o),Math.min(i.h-1,a[3]+o)])}let n=Jf(i,e,{holes:t.mode!=="cutter",smooth:t.mode==="figure"?4:2,least:t.mode==="figure"?.006:.0015,one:t.mode==="figure"});if(!n)return null;if(t.mode==="cutter"){let a=hh(n.c.offset(1.2,"Round",2,24).offset(-.6,"Round",2,24));return a.offset(1.2,"Round",2,32).subtract(a).extrude(t.h).add(a.offset(4.4,"Round",2,32).subtract(a).extrude(2))}if(t.mode==="figure"){let a=td(i),o=t.h/2-.4,{det:l}=fh(i),c=Math.round((n.H>e*1.35?110:150)*(Yi()?.5:1)),h=Math.min(230,Math.round(c*n.H/e)),f=d=>(-e/2+e*d/c)/n.k+n.cx,u=d=>n.cy-(n.H/2-n.H*d/h)/n.k,m=(t.e===void 0?35:t.e)/100*Math.min(o,e*.2)*.5,g=ed(e,n.H,c,h,(d,p)=>{let M=f(d),C=u(p),E=dh(a,M,C);return .4+o*E+m*us(l,i.w,i.h,M,C)*Math.min(1,E*1.8)},(d,p)=>-.4-o*dh(a,f(d),u(p)));g=g.intersect(n.c.offset(-.02,"Miter",2).extrude(t.h*3).translate(0,0,-t.h*1.5)),g=g.rotate(90,0,0);let x=g.boundingBox();if(g=g.translate(0,0,-x.min[2]),t.foot){let d=Math.min(2.5,n.H*.04),p=g.trimByPlane([0,0,-1],-Math.max(d+.5,n.H*.06)).boundingBox(),M=Math.max(p.max[0]-p.min[0]+10,e*.5),C=Math.max(t.h*1.15,M*.5),E=Math.max(3,n.H*.045);g=g.trimByPlane([0,0,1],d).translate(0,0,E-d).add(gi(rn(20).scale([M/40,C/40]).translate([(p.min[0]+p.max[0])/2,0]),E+.02,.8))}return g}let r=n.c;if(t.back&&(r=null),t.back){let a=hh(n.c.offset(2.6,"Round",2,32)),o=a.extrude(Math.max(1,t.h*.5)).add(n.c.extrude(t.h));return t.eye&&(o=Qf(o,a,t.h*.5,n)),o}let s=r.extrude(t.h);return t.eye&&(s=Qf(s,hh(r),t.h,n)),s}function Qf(i,t,e,n){let r=t.toPolygons().flat(),s=r[0];for(let o of r)(o[1]>s[1]||o[1]===s[1]&&Math.abs(o[0])<Math.abs(s[0]))&&(s=o);e=Math.max(1.6,e);let a=[s[0],s[1]+2.6];return i.add(ke.hull([rn(4.8).translate(a),rn(3).translate([s[0],s[1]-3])]).intersect(ke.square([400,400],!0).translate([0,s[1]-1.5+200])).extrude(e)).subtract(ci(2.1,e*6).translate(a[0],a[1],-e))}var ca={figure:[{k:"w",n:"\u0428\u0438\u0440\u0438\u043D\u0430",min:10,max:250,step:1,d:60,u:"\u043C\u043C"},{k:"h",n:"\u041E\u0431\u044A\u0451\u043C",min:4,max:120,step:1,d:26,u:"\u043C\u043C"},{k:"e",n:"\u0414\u0435\u0442\u0430\u043B\u0438",min:0,max:100,step:5,d:35,u:"%"},{k:"foot",n:"\u041F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0430",type:"bool",d:!0}],flat:[{k:"w",n:"\u0428\u0438\u0440\u0438\u043D\u0430",min:5,max:300,step:1,d:60,u:"\u043C\u043C"},{k:"h",n:"\u0422\u043E\u043B\u0449\u0438\u043D\u0430",min:.8,max:100,step:.2,d:4,u:"\u043C\u043C"},{k:"back",n:"\u041F\u043E\u0434\u043B\u043E\u0436\u043A\u0430",type:"bool",d:!1},{k:"eye",n:"\u0423\u0448\u043A\u043E \u0434\u043B\u044F \u043A\u043E\u043B\u044C\u0446\u0430",type:"bool",d:!1}],relief:[{k:"w",n:"\u0428\u0438\u0440\u0438\u043D\u0430",min:20,max:250,step:1,d:90,u:"\u043C\u043C"},{k:"h",n:"\u041E\u0441\u043D\u043E\u0432\u0430",min:.6,max:20,step:.2,d:1.6,u:"\u043C\u043C"},{k:"r",n:"\u0420\u0435\u043B\u044C\u0435\u0444",min:.4,max:30,step:.2,d:4,u:"\u043C\u043C"},{k:"cut",n:"\u0412\u044B\u0440\u0435\u0437\u0430\u0442\u044C \u043F\u043E \u043A\u043E\u043D\u0442\u0443\u0440\u0443",type:"bool",d:!1},{k:"inv",n:"\u0422\u0451\u043C\u043D\u043E\u0435 \u0432\u044B\u0448\u0435",type:"bool",d:!1}],cutter:[{k:"w",n:"\u0428\u0438\u0440\u0438\u043D\u0430",min:20,max:200,step:1,d:75,u:"\u043C\u043C"},{k:"h",n:"\u0412\u044B\u0441\u043E\u0442\u0430",min:6,max:30,step:1,d:14,u:"\u043C\u043C"}]},id=[["figure","\u0424\u0438\u0433\u0443\u0440\u043A\u0430"],["flat","\u041F\u043B\u043E\u0441\u043A\u0430\u044F"],["relief","\u0420\u0435\u043B\u044C\u0435\u0444"],["cutter","\u0424\u043E\u0440\u043C\u043E\u0447\u043A\u0430"]],ph=i=>Object.fromEntries(ca[i].map(t=>[t.k,t.d]));var _i=new Map,f0=1,d0=()=>"o"+f0+++Math.random().toString(36).slice(2,5),Or=(i,t={})=>({id:d0(),t:i,p:{...Gn[i]?ch(i):{},...t},x:0,y:0,z:0,rx:0,ry:0,rz:0,k:100,hole:!1}),p0={figure:"\u0424\u0438\u0433\u0443\u0440\u043A\u0430 \u043F\u043E \u0444\u043E\u0442\u043E",flat:"\u041F\u043B\u043E\u0441\u043A\u0430\u044F \u043F\u043E \u0444\u043E\u0442\u043E",relief:"\u0420\u0435\u043B\u044C\u0435\u0444 \u043F\u043E \u0444\u043E\u0442\u043E",cutter:"\u0424\u043E\u0440\u043C\u043E\u0447\u043A\u0430 \u043F\u043E \u0444\u043E\u0442\u043E"},gh=i=>i.t==="photo"&&p0[i.p.mode]||i.name||(Gn[i.t]?Gn[i.t].short||Gn[i.t].n:"\u0424\u043E\u0440\u043C\u0430"),ha=new Map,mh=i=>i.t+JSON.stringify(i.p)+(i.src||"");function rd(i,t){let e=(t&&i.t!=="file"?"~":"")+mh(i),n=ha.get(e);if(n)return n.used=performance.now(),n;if(i.t==="file"){let r=_i.get(i.src);n=r?{m:r.m,loose:r.loose,keep:!0}:{m:null}}else{ah(t?.55:1);let r=null;try{r=po(()=>{let s;return i.t==="photo"?s=nd(_i.get(i.src),i.p):s=Gn[i.t].make(i.t==="draw"?{...i.p,pts:i.pts}:i.p),s&&!s.isEmpty()?sh(s).asOriginal():null})}finally{ah(1)}n={m:r}}return n.used=performance.now(),ha.set(e,n),n}function m0(i){if(ha.size<60+i.size)return;let t=[...ha.entries()].filter(([e,n])=>!n.keep&&!i.has(e)).sort((e,n)=>e[1].used-n[1].used).slice(0,30);for(let[e,n]of t)n.m&&n.m.delete(),ha.delete(e)}function _h(i,t){return fo(()=>{let e=sd(i,t);if(!e)return null;let n=e.getMesh(),r=e.boundingBox();return{v:n.vertProperties.slice(),np:n.numProp,t:n.triVerts.slice(),min:[...r.min],max:[...r.max]}})}function sd(i,t){let e=rd(i,t);if(!e.m)return null;let n=e.m,r=i.k/100;if(r!==1&&(n=n.scale([r,r,r])),i.rx||i.ry||i.rz){n=n.rotate(i.rx,i.ry,i.rz);let s=n.boundingBox();n=n.translate(0,0,-s.min[2])}return n.translate(i.x,i.y,i.z)}function vh(i,t){let e=i.map(n=>n.p&&n.p.f).filter(n=>n&&!Wf(n));return e.length?Promise.all(e.map(n=>_o(n,t))):null}function bo(i,t){let e=[];m0(new Set(i.flatMap(o=>[mh(o),"~"+mh(o)])));let n=fo(()=>{let o=[],l=[],c=new Map;for(let m of i){let g=rd(m,t);if(g.loose){e.push({o:m,g:g.loose});continue}let x=sd(m,t);x&&(x=x.asOriginal(),c.set(x.originalID(),m.id),(m.hole?l:o).push(x))}if(!o.length)return{ids:c};let h=o.length>1?ze.union(o):o[0];if(l.length&&(h=h.subtract(l.length>1?ze.union(l):l[0])),h.isEmpty())return{ids:c,empty:!0};let f=h.getMesh(),u=h.boundingBox();return{ids:c,mesh:{v:f.vertProperties.slice(),np:f.numProp,t:f.triVerts.slice(),run:f.runIndex.slice(),rid:f.runOriginalID.slice()},vol:h.volume(),area:h.surfaceArea(),box:u,parts:!t&&(i.length>1||l.length)?g0(h):1}}),{vol:r=0,area:s=0,box:a=null}=n;for(let o of e){let l=o.o.k/100;r+=o.g.vol*l**3,s+=o.g.area*l*l;let c=x0(o);a=a?{min:a.min.map((h,f)=>Math.min(h,c.min[f])),max:a.max.map((h,f)=>Math.max(h,c.max[f]))}:c}return{...n,loose:e,vol:r,area:s,box:a,size:a?a.max.map((o,l)=>o-a.min[l]):[0,0,0]}}function g0(i){return i.numTri()>6e4?1:i.decompose().length}function _0(i){let t=Math.PI/180,[e,n,r]=[i.rx*t,i.ry*t,i.rz*t],s=i.k/100,a=Math.cos(e),o=Math.sin(e),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);return[[l*h*s,(o*c*h-a*f)*s,(a*c*h+o*f)*s],[l*f*s,(o*c*f+a*h)*s,(a*c*f-o*h)*s],[-c*s,o*l*s,a*l*s]]}function v0(i){let t=_0(i.o),e=i.g.pos,n=new Float32Array(e.length),r=1/0;for(let s=0;s<e.length;s+=3){let a=e[s],o=e[s+1],l=e[s+2];for(let c=0;c<3;c++)n[s+c]=t[c][0]*a+t[c][1]*o+t[c][2]*l;n[s+2]<r&&(r=n[s+2])}for(let s=0;s<n.length;s+=3)n[s]+=i.o.x,n[s+1]+=i.o.y,n[s+2]+=i.o.z-r;return n}function x0(i){let t=i.w=v0(i),e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let r=0;r<t.length;r++){let s=r%3;t[r]<e[s]&&(e[s]=t[r]),t[r]>n[s]&&(n[s]=t[r])}return{min:e,max:n}}function ad(i,t,e,n){let r=e.solid?1:n,s=Math.min(i,t*1.2);return(s+(i-s)*r)/1e3*e.density}function od(i){let t=[],e=(a,o,l,c)=>t.push(a[o],a[o+1],a[o+2],a[l],a[l+1],a[l+2],a[c],a[c+1],a[c+2]);if(i.mesh){let{v:a,np:o,t:l}=i.mesh;for(let c=0;c<l.length;c+=3)e(a,l[c]*o,l[c+1]*o,l[c+2]*o)}for(let a of i.loose||[]){let o=a.w;for(let l=0;l<o.length;l+=9)e(o,l,l+3,l+6)}let n=t.length/9,r=new ArrayBuffer(84+n*50),s=new DataView(r);s.setUint32(80,n,!0);for(let a=0;a<n;a++){let o=a*9,l=84+a*50,c=t[o+3]-t[o],h=t[o+4]-t[o+1],f=t[o+5]-t[o+2],u=t[o+6]-t[o],m=t[o+7]-t[o+1],g=t[o+8]-t[o+2],x=h*g-f*m,d=f*u-c*g,p=c*m-h*u,M=Math.hypot(x,d,p)||1;s.setFloat32(l,x/M,!0),s.setFloat32(l+4,d/M,!0),s.setFloat32(l+8,p/M,!0);for(let C=0;C<9;C++)s.setFloat32(l+12+C*4,t[o+C],!0)}return new Blob([r],{type:"model/stl"})}function xh(i,t){let e="f"+Math.random().toString(36).slice(2,8),n=t.length/3,r=new Uint32Array(n),s=new Map,a=[];for(let h=0;h<n;h++){let f=t[h*3],u=t[h*3+1],m=t[h*3+2],g=Math.round(f*2e3)+"_"+Math.round(u*2e3)+"_"+Math.round(m*2e3),x=s.get(g);x===void 0&&(x=a.length/3,s.set(g,x),a.push(f,u,m)),r[h]=x}let o=[];for(let h=0;h<n;h+=3)r[h]!==r[h+1]&&r[h+1]!==r[h+2]&&r[h]!==r[h+2]&&o.push(r[h],r[h+1],r[h+2]);let l={name:i,m:null,loose:null};if(o.length/3<=7e5)try{l.m=po(()=>{let h=new cs({numProp:3,vertProperties:new Float32Array(a),triVerts:new Uint32Array(o)});h.merge();let f=aa(h);return f.isEmpty()||f.volume()<=0?null:sh(f).asOriginal()})}catch{l.m=null}if(!l.m){let h=1e9,f=1e9,u=1e9,m=-1e9,g=-1e9;for(let M=0;M<t.length;M+=3)h=Math.min(h,t[M]),m=Math.max(m,t[M]),f=Math.min(f,t[M+1]),g=Math.max(g,t[M+1]),u=Math.min(u,t[M+2]);let x=new Float32Array(t.length),d=0,p=0;for(let M=0;M<t.length;M+=3)x[M]=t[M]-(h+m)/2,x[M+1]=t[M+1]-(f+g)/2,x[M+2]=t[M+2]-u;for(let M=0;M<x.length;M+=9){let[C,E,D,T,y,w,B,I,k]=x.subarray(M,M+9);d+=(C*(y*k-w*I)-E*(T*k-w*B)+D*(T*I-y*B))/6;let W=T-C,U=y-E,X=w-D,K=B-C,et=I-E,q=k-D;p+=Math.hypot(U*q-X*et,X*K-W*q,W*et-U*K)/2}l.loose={pos:x,vol:Math.abs(d),area:p}}_i.set(e,l);let c=Or("file");return c.src=e,c.name=i.replace(/\.[^.]+$/,"").slice(0,26)||"\u0424\u0430\u0439\u043B",c.fileName=i,c}var y0=i=>btoa(String.fromCharCode(...i)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),M0=i=>Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0));function ld(i){let t=i.objs.filter(e=>e.t!=="photo"&&e.t!=="file").map(e=>{let n=Gn[e.t]?ch(e.t):{},r={};for(let a in e.p)e.p[a]!==n[a]&&(r[a]=e.p[a]);let s=[e.t,r,[e.x,e.y,e.z,e.rx,e.ry,e.rz,e.k].map(a=>Math.round(a*10)/10),e.hole?1:0];return e.pts&&s.push(e.pts.map(a=>[Math.round(a[0]),Math.round(a[1])])),s});return y0(Nf(Ff(JSON.stringify({v:1,m:i.mat,c:i.color,f:i.fill,q:i.qty,o:t})),{level:9}))}function cd(i){try{let t=JSON.parse(ls(ih(M0(i))));return Array.isArray(t.o)?{objs:t.o.filter(n=>Gn[n[0]]).slice(0,60).map(n=>{let r=Or(n[0],n[1]);return[r.x,r.y,r.z,r.rx,r.ry,r.rz,r.k]=n[2].map(Number),r.hole=!!n[3],n[4]&&(r.pts=n[4]),r}),mat:t.m,color:t.c,fill:t.f,qty:t.q}:null}catch{return null}}var Br=null,S0=0,fs=new Map;function dd(i){return Br||(Br=new Worker(i+"seg.js"),Br.onmessage=({data:t})=>{if(t.t==="load"||t.t==="run"){for(let n of fs.values())n.on&&n.on(t.t==="load"?t.k*.5:.5+t.k*.5);return}let e=fs.get(t.id);e&&(fs.delete(t.id),t.t==="mask"?e.ok(t.m):e.no(new Error(t.e)))},Br.onerror=t=>{for(let e of fs.values())e.no(new Error(t.message||"\u043F\u043E\u0442\u043E\u043A"));fs.clear(),Br=null}),Br}var b0=(i,t,e,n)=>new Promise((r,s)=>{let a=++S0;fs.set(a,{ok:r,no:s,on:n}),dd(i).postMessage({base:i,px:t,n:e,id:a},[t.buffer])}),pd=i=>{Br||dd(i).postMessage({base:i})};async function w0(i){try{return await createImageBitmap(i,{imageOrientation:"from-image"})}catch{}let t=URL.createObjectURL(i);try{let e=new Image;return e.src=t,await e.decode(),e}finally{setTimeout(()=>URL.revokeObjectURL(t),4e3)}}var hd=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),e};function ud(i,t,e,n,r,s){let a=(x,d)=>x.map((p,M)=>p*d[M]),o=En(i,e,n,r),l=En(t,e,n,r),c=En(a(i,t),e,n,r),h=En(a(i,i),e,n,r),f=new Float32Array(e*n),u=new Float32Array(e*n);for(let x=0;x<f.length;x++){let d=h[x]-o[x]*o[x];f[x]=(c[x]-o[x]*l[x])/(d+s),u[x]=l[x]-f[x]*o[x]}let m=En(f,e,n,r),g=En(u,e,n,r);return m.map((x,d)=>Math.max(0,Math.min(1,x*i[d]+g[d])))}function fd(i,t,e,n,r,s=0,a=0,o=n,l=r){let c=new Float32Array(n*r);for(let h=0;h<r;h++)for(let f=0;f<n;f++){let u=(f-s+.5)/o*t-.5,m=(h-a+.5)/l*e-.5;if(u<-.5||m<-.5||u>t-.5||m>e-.5)continue;let g=Math.max(0,Math.min(t-2,Math.floor(u))),x=Math.max(0,Math.min(e-2,Math.floor(m))),d=Math.max(0,Math.min(1,u-g)),p=Math.max(0,Math.min(1,m-x)),M=x*t+g;c[h*n+f]=(i[M]*(1-d)+i[M+1]*d)*(1-p)+(i[M+t]*(1-d)+i[M+t+1]*d)*p}return c}var yh=(i,t,e)=>{let n=t,r=e,s=-1,a=-1,o=0;for(let l=0;l<e;l++)for(let c=0;c<t;c++)i[l*t+c]>.5&&(o++,n=Math.min(n,c),s=Math.max(s,c),r=Math.min(r,l),a=Math.max(a,l));return{a:n,b:r,c:s,d:a,s:o}};function T0(i,t,e){let n=new Float32Array(t*e),r=[];for(let s=0;s<160;s++){let a=s/160*4,o=a%1,[l,c]=a<1?[o*(t-1),0]:a<2?[t-1,o*(e-1)]:a<3?[(1-o)*(t-1),e-1]:[0,(1-o)*(e-1)],h=((c|0)*t+(l|0))*4;r.push([i[h],i[h+1],i[h+2]])}for(let s=0;s<n.length;s++){let a=1e9;for(let o of r)a=Math.min(a,Math.abs(i[s*4]-o[0])+Math.abs(i[s*4+1]-o[1])+Math.abs(i[s*4+2]-o[2]));n[s]=Math.max(0,Math.min(1,(a-34)/50))}return n}async function md(i,t,e=()=>{}){let n=await w0(i),r=n.width||n.naturalWidth,s=n.height||n.naturalHeight;if(!r)throw new Error("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u043E\u0442\u043E");let a=420/Math.max(r,s),o=Math.max(24,Math.round(r*a)),l=Math.max(24,Math.round(s*a)),c=hd(o,l),h=c.getContext("2d",{willReadFrequently:!0});h.imageSmoothingQuality="high",h.drawImage(n,0,0,o,l);let f=h.getImageData(0,0,o,l).data,u=new Float32Array(o*l),m=0;for(let T=0;T<u.length;T++)u[T]=(f[T*4]*.299+f[T*4+1]*.587+f[T*4+2]*.114)/255,f[T*4+3]<128&&m++;let g=async(T,y,w,B,I,k)=>{let W=hd(320,320),U=W.getContext("2d",{willReadFrequently:!0});return U.fillStyle="#fff",U.fillRect(0,0,320,320),U.imageSmoothingQuality="high",U.drawImage(n,T,y,w,B,0,0,320,320),b0(t,U.getImageData(0,0,320,320).data,320,X=>e(I+(k-I)*X))},x,d=!1;if(m>u.length*.03)x=u.map((T,y)=>f[y*4+3]/255);else try{let T=await g(0,0,r,s,0,.75);x=fd(T,320,320,o,l);let y=yh(T,320,320);if(y.s>60&&(y.c-y.a)*(y.d-y.b)<320*320*.5){let B=(y.c-y.a)/320*r,I=(y.d-y.b)/320*s,k=Math.max(0,y.a/320*r-B*.14),W=Math.max(0,y.b/320*s-I*.14),U=Math.min(r-k,B*(1+2*.14)),X=Math.min(s-W,I*(1+2*.14)),K=await g(k,W,U,X,.75,.97),et=fd(K,320,320,o,l,k*a,W*a,U*a,X*a),q=En(x.map(ot=>ot>.35?1:0),o,l,9);yh(et,o,l).s>y.s/102400*o*l*.45&&(x=et.map((ot,Q)=>q[Q]>.02?ot:0))}x=ud(u,x,o,l,5,.0012)}catch{x=ud(u,T0(f,o,l),o,l,4,.002),d=!0}yh(x,o,l).s<o*l*.004&&(x=new Float32Array(o*l).fill(1),d=!0),x=Mh(x,o,l);let M=Array.from(u).sort((T,y)=>T-y),C=M[M.length*.02|0],E=M[M.length*.98|0],D=En(u.map(T=>Math.max(0,Math.min(1,(T-C)/(E-C||1)))),o,l,1);return e(1),{w:o,h:l,mask:x,gray:D,poor:d,pic:c.toDataURL("image/jpeg",.82)}}function Mh(i,t,e){let n=new Int32Array(t*e),r=[0],s=[],a=0;for(let l=0;l<n.length;l++)if(i[l]>.5&&!n[l])for(a++,r[a]=0,s.push(l),n[l]=a;s.length;){let c=s.pop(),h=c%t;r[a]++;for(let f of[h>0?c-1:-1,h<t-1?c+1:-1,c-t,c+t])f>=0&&f<n.length&&i[f]>.5&&!n[f]&&(n[f]=a,s.push(f))}let o=Math.max(...r);return i.map((l,c)=>n[c]&&r[n[c]]<o*.06?0:l)}function A0(i){let t=new DataView(i),e=i.byteLength>84?t.getUint32(80,!0):0;if(e&&84+e*50<=i.byteLength+2&&84+e*50>=i.byteLength-600){let o=new Float32Array(e*9);for(let l=0;l<e;l++)for(let c=0;c<9;c++)o[l*9+c]=t.getFloat32(84+l*50+12+c*4,!0);return o}let n=new TextDecoder().decode(i),r=[],s=/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g,a;for(;a=s.exec(n);)r.push(+a[1],+a[2],+a[3]);return new Float32Array(r)}function E0(i){let t=[],e=[];for(let n of new TextDecoder().decode(i).split(`
`)){let r=n.trim().split(/\s+/);if(r[0]==="v")t.push([+r[1],+r[2],+r[3]]);else if(r[0]==="f"){let s=r.slice(1).map(a=>{let o=parseInt(a,10);return t[o<0?t.length+o:o-1]});for(let a=1;a<s.length-1;a++)s[0]&&s[a]&&s[a+1]&&e.push(...s[0],...s[a],...s[a+1])}}return new Float32Array(e)}function C0(i){let t=Of(new Uint8Array(i)),e={};for(let u in t)/\.model$/i.test(u)&&(e["/"+u.replace(/^\//,"")]=new DOMParser().parseFromString(ls(t[u]),"application/xml"));let n=Object.keys(e).find(u=>/3dmodel\.model$/i.test(u))||Object.keys(e)[0];if(!n)throw new Error("\u043F\u0443\u0441\u0442\u043E\u0439 3MF");let r={micron:.001,millimeter:1,centimeter:10,inch:25.4,foot:304.8,meter:1e3}[e[n].documentElement.getAttribute("unit")||"millimeter"]||1,s=[],a=[1,0,0,0,1,0,0,0,1,0,0,0],o=u=>u?u.trim().split(/\s+/).map(Number):a,l=(u,m)=>{let g=[];for(let x=0;x<4;x++)for(let d=0;d<3;d++)g.push(u[x*3]*m[d]+u[x*3+1]*m[3+d]+u[x*3+2]*m[6+d]+(x===3?m[9+d]:0));return g},c=(u,m)=>[...u.getElementsByTagNameNS("*",m)],h=(u,m,g,x=0)=>{let d=e[u];if(!d||x>12)return;let p=c(d,"object").find(C=>C.getAttribute("id")===m);if(!p)return;let M=c(p,"mesh")[0];if(M){let C=c(M,"vertex").map(E=>{let D=+E.getAttribute("x"),T=+E.getAttribute("y"),y=+E.getAttribute("z");return[D*g[0]+T*g[3]+y*g[6]+g[9],D*g[1]+T*g[4]+y*g[7]+g[10],D*g[2]+T*g[5]+y*g[8]+g[11]]});for(let E of c(M,"triangle"))for(let D of["v1","v2","v3"]){let T=C[+E.getAttribute(D)];s.push(T[0]*r,T[1]*r,T[2]*r)}}for(let C of c(p,"component"))h([...C.attributes].find(E=>E.localName==="path")?.value||u,C.getAttribute("objectid"),l(o(C.getAttribute("transform")),g),x+1)},f=c(e[n],"item");if(f.length)for(let u of f)h([...u.attributes].find(m=>m.localName==="path")?.value||n,u.getAttribute("objectid"),o(u.getAttribute("transform")));else for(let u of c(e[n],"object"))h(n,u.getAttribute("id"),a);return new Float32Array(s)}async function gd(i){let t=i.name.toLowerCase().split(".").pop(),e=await i.arrayBuffer(),n;if(t==="stl")n=A0(e);else if(t==="obj")n=E0(e);else if(t==="3mf")n=C0(e);else throw new Error("\u0444\u043E\u0440\u043C\u0430\u0442");if(n.length<36||!n.every(Number.isFinite))throw new Error("\u043F\u0443\u0441\u0442\u043E");let r=1e9,s=-1e9;for(let m=0;m<n.length;m++)n[m]<r&&(r=n[m]),n[m]>s&&(s=n[m]);let a=1e9,o=-1e9,l=1e9,c=-1e9,h=1e9,f=-1e9;for(let m=0;m<n.length;m+=3)a=Math.min(a,n[m]),o=Math.max(o,n[m]),l=Math.min(l,n[m+1]),c=Math.max(c,n[m+1]),h=Math.min(h,n[m+2]),f=Math.max(f,n[m+2]);let u=Math.max(o-a,c-l,f-h);if(u<2&&u>0)for(let m=0;m<n.length;m++)n[m]*=1e3;return n}var Ar={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jd=0,Qh=1,Jd=2;var qr=1,Kd=2,Bs=3,Fi=0,Tn=1,di=2,$r=0,zs=1,tu=2,eu=3,nu=4,Qd=5;var Yr=100,tp=101,ep=102,np=103,ip=104,rp=200,sp=201,ap=202,op=203,iu=204,ru=205,lp=206,cp=207,hp=208,up=209,fp=210,dp=211,pp=212,mp=213,gp=214,Qo=0,tl=1,el=2,Es=3,nl=4,il=5,rl=6,sl=7,su=0,_p=1,vp=2,Oi=0,au=1,ou=2,lu=3,cu=4,hu=5,uu=6,Ba=7;var fu=300,sr=301,Cr=302,za=303,ka=304,al=1e3,Di=1001,ol=1002,en=1003,Nl=1004;var du=1005;var Fn=1006,xp=1007;var Zr=1008;var qn=1009,pu=1010,mu=1011,ks=1012,Ul=1013,bi=1014,pi=1015,wi=1016,Fl=1017,Ol=1018,jr=1020,gu=35902,_u=35899,vu=1021,xu=1022,Ti=1023,Ni=1026,Bi=1027,yu=1028,Bl=1029,Rr=1030,zl=1031;var kl=1033,Va=33776,Ga=33777,Ha=33778,Wa=33779,Vl=35840,Gl=35841,Hl=35842,Wl=35843,Xl=36196,ql=37492,$l=37496,Yl=37488,Zl=37489,Xa=37490,jl=37491,Jl=37808,Kl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,rc=37815,sc=37816,ac=37817,oc=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,qa=36285,gc=36286;var va=2300,ll=2301,Jo=2302,Xh=2303,qh=2400,$h=2401,Yh=2402;var yp=3200;var _c=0,Mp=1,ar="",ni="srgb",xa="srgb-linear",ya="linear",Ie="srgb";var Ko=7680;var Sp=519,bp=512,wp=513,Tp=514,Mu=515,Ap=516,Ep=517,Su=518,bu=519,Cp=35044;var wu="300 es",ui=2e3,Cs=2001;function R0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var P0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(P0.Float16Array=Float16Array);function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=Ma("canvas");return i.style.display="block",i}var _d={},Rs=null;function Tu(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function Pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=Pp(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Pp(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Li(...i){let t=i.join(" ");t in _d||(_d[t]=!0,ne(...i))}function Ip(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Dp={[Qo]:Qo,[el]:rl,[nl]:nl,[Es]:il,[tl]:tl,[rl]:el,[sl]:sl,[il]:Es},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,ga=Math.PI/180,Ps=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function D0(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function L0(i,t,e){return i!==t?(e-i)/(t-i):0}function _a(i,t,e){return(1-e)*i+e*t}function N0(i,t,e,n){return _a(i,t,1-Math.exp(-e*n))}function U0(i,t=1){return t-Math.abs(Au(i,t*2)-t)}function F0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function O0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function B0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function z0(i,t){return i+Math.random()*(t-i)}function k0(i){return i*(.5-Math.random())}function V0(i){i!==void 0&&(vd=i);let t=vd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G0(i){return i*ga}function H0(i){return i*Ps}function W0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function X0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function $a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function q0(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),f=s((t-n)/2),u=a((t-n)/2),m=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Eu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Np(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cu={DEG2RAD:ga,RAD2DEG:Ps,generateUUID:Vs,clamp:_e,euclideanModulo:Au,mapLinear:D0,inverseLerp:L0,lerp:_a,damp:N0,pingpong:U0,smoothstep:F0,smootherstep:O0,randInt:B0,randFloat:z0,randFloatSpread:k0,seededRandom:V0,degToRad:G0,radToDeg:H0,isPowerOfTwo:W0,ceilPowerOfTwo:X0,floorPowerOfTwo:$a,setQuaternionFromProperEuler:q0,normalize:Np,denormalize:Lp},Lu=class Lu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lu.prototype.isVector2=!0;var te=Lu,ii=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],u=s[a+0],m=s[a+1],g=s[a+2],x=s[a+3];if(f!==x||l!==u||c!==m||h!==g){let d=l*u+c*m+h*g+f*x;d<0&&(u=-u,m=-m,g=-g,x=-x,d=-d);let p=1-o;if(d<.9995){let M=Math.acos(d),C=Math.sin(M);p=Math.sin(p*M)/C,o=Math.sin(o*M)/C,l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,f=f*p+x*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,f=f*p+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[a],u=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+h*f+l*m-c*u,t[e+1]=l*g+h*u+c*f-o*m,t[e+2]=c*g+h*m+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),f=o(s/2),u=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"YZX":this._x=u*h*f+c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f-u*m*g;break;case"XZY":this._x=u*h*f-c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f+u*m*g;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var Y=Nu,Sh=new Y,xd=new ii,Uu=class Uu{constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],g=n[8],x=r[0],d=r[3],p=r[6],M=r[1],C=r[4],E=r[7],D=r[2],T=r[5],y=r[8];return s[0]=a*x+o*M+l*D,s[3]=a*d+o*C+l*T,s[6]=a*p+o*E+l*y,s[1]=c*x+h*M+f*D,s[4]=c*d+h*C+f*T,s[7]=c*p+h*E+f*y,s[2]=u*x+m*M+g*D,s[5]=u*d+m*C+g*T,s[8]=u*p+m*E+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*s,m=c*s-a*l,g=e*f+n*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(r*c-h*n)*x,t[2]=(o*n-r*a)*x,t[3]=u*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var ce=Uu,bh=new ce,yd=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $0(){let i={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ie&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(r.r=As(r.r),r.g=As(r.g),r.b=As(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?ya:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xa]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),i}var Me=$0();function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=Ma("canvas")),ds.width=t.width,ds.height=t.height;let r=ds.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=nr(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(nr(e[n]/255)*255):e[n]=nr(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(wh(r[a].image)):s.push(wh(r[a]))}else s=wh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Z0=0,Th=new Y,Wn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,r=Di,s=Fn,a=Zr,o=Ti,l=qn,c=i.DEFAULT_ANISOTROPY,h=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Vs(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case al:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case al:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=fu;Wn.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],g=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,E=(m+1)/2,D=(p+1)/2,T=(h+u)/4,y=(f+x)/4,w=(g+d)/4;return C>E&&C>D?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=T/n,s=y/n):E>D?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=T/r,s=w/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=y/s,r=w/s),this.set(n,r,s,e),this}let M=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var Xe=Fu,hl=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Wn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sa=class extends Wn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Wn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ll=class Ll{constructor(t,e,n,r,s,a,o,l,c,h,f,u,m,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,f,u,m,g,x,d)}set(t,e,n,r,s,a,o,l,c,h,f,u,m,g,x,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ps.setFromMatrixColumn(t,0).length(),s=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=a*h,m=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,g=c*h,x=c*f;e[0]=u+x*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,g=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,J0)}lookAt(t,e,n){let r=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),pr.crossVectors(n,ti),pr.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),pr.crossVectors(n,ti)),pr.normalize(),wo.crossVectors(ti,pr),r[0]=pr.x,r[4]=wo.x,r[8]=ti.x,r[1]=pr.y,r[5]=wo.y,r[9]=ti.y,r[2]=pr.z,r[6]=wo.z,r[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],g=n[2],x=n[6],d=n[10],p=n[14],M=n[3],C=n[7],E=n[11],D=n[15],T=r[0],y=r[4],w=r[8],B=r[12],I=r[1],k=r[5],W=r[9],U=r[13],X=r[2],K=r[6],et=r[10],q=r[14],ot=r[3],Q=r[7],ut=r[11],wt=r[15];return s[0]=a*T+o*I+l*X+c*ot,s[4]=a*y+o*k+l*K+c*Q,s[8]=a*w+o*W+l*et+c*ut,s[12]=a*B+o*U+l*q+c*wt,s[1]=h*T+f*I+u*X+m*ot,s[5]=h*y+f*k+u*K+m*Q,s[9]=h*w+f*W+u*et+m*ut,s[13]=h*B+f*U+u*q+m*wt,s[2]=g*T+x*I+d*X+p*ot,s[6]=g*y+x*k+d*K+p*Q,s[10]=g*w+x*W+d*et+p*ut,s[14]=g*B+x*U+d*q+p*wt,s[3]=M*T+C*I+E*X+D*ot,s[7]=M*y+C*k+E*K+D*Q,s[11]=M*w+C*W+E*et+D*ut,s[15]=M*B+C*U+E*q+D*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],x=t[7],d=t[11],p=t[15],M=l*m-c*u,C=o*m-c*f,E=o*u-l*f,D=a*m-c*h,T=a*u-l*h,y=a*f-o*h;return e*(x*M-d*C+p*E)-n*(g*M-d*D+p*T)+r*(g*C-x*D+p*y)-s*(g*E-x*T+d*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],x=t[13],d=t[14],p=t[15],M=e*o-n*a,C=e*l-r*a,E=e*c-s*a,D=n*l-r*o,T=n*c-s*o,y=r*c-s*l,w=h*x-f*g,B=h*d-u*g,I=h*p-m*g,k=f*d-u*x,W=f*p-m*x,U=u*p-m*d,X=M*U-C*W+E*k+D*I-T*B+y*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return t[0]=(o*U-l*W+c*k)*K,t[1]=(r*W-n*U-s*k)*K,t[2]=(x*y-d*T+p*D)*K,t[3]=(u*T-f*y-m*D)*K,t[4]=(l*I-a*U-c*B)*K,t[5]=(e*U-r*I+s*B)*K,t[6]=(d*E-g*y-p*C)*K,t[7]=(h*y-u*E+m*C)*K,t[8]=(a*W-o*I+c*w)*K,t[9]=(n*I-e*W-s*w)*K,t[10]=(g*T-x*E+p*M)*K,t[11]=(f*E-h*T-m*M)*K,t[12]=(o*B-a*k-l*w)*K,t[13]=(e*k-n*B+r*w)*K,t[14]=(x*C-g*D-d*M)*K,t[15]=(h*D-f*C+u*M)*K,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,u=s*c,m=s*h,g=s*f,x=a*h,d=a*f,p=o*f,M=l*c,C=l*h,E=l*f,D=n.x,T=n.y,y=n.z;return r[0]=(1-(x+p))*D,r[1]=(m+E)*D,r[2]=(g-C)*D,r[3]=0,r[4]=(m-E)*T,r[5]=(1-(u+p))*T,r[6]=(d+M)*T,r[7]=0,r[8]=(g+C)*y,r[9]=(d-M)*y,r[10]=(1-(u+x))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=ps.set(r[0],r[1],r[2]).length(),o=ps.set(r[4],r[5],r[6]).length(),l=ps.set(r[8],r[9],r[10]).length();s<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,f=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=ui,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-r),u=(e+t)/(e-t),m=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===ui)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Cs)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-r),u=-(e+t)/(e-t),m=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===ui)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Cs)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ll.prototype.isMatrix4=!0;var We=Ll,ps=new Y,vi=new We,j0=new Y(0,0,0),J0=new Y(1,1,1),pr=new Y,wo=new Y,ti=new Y,Sd=new We,bd=new ii,ir=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,wd=new Y,ms=new ii,ji=new We,To=new Y,ua=new Y,Q0=new Y,t_=new ii,Td=new Y(1,0,0),Ad=new Y(0,1,0),Ed=new Y(0,0,1),Cd={type:"added"},e_={type:"removed"},gs={type:"childadded",child:null},Ah={type:"childremoved",child:null},Eh=!0,Ch=!0,Xn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new ir,n=new ii,r=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new ce}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Eh,this.matrixWorldAutoUpdate=Ch,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Ad,t)}rotateZ(t){return this.rotateOnAxis(Ed,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Ad,t)}translateZ(t){return this.translateOnAxis(Ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ua,To,this.up):ji.lookAt(To,ua,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(ji),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),gs.child=t,this.dispatchEvent(gs),gs.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e_),Ah.child=t,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,Q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch=t}};Xn.DEFAULT_UP=new Y(0,1,0);var er=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},n_={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new er;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Rh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=Au(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Rh(a,s,t+1/3),this.g=Rh(a,s,t),this.b=Rh(a,s,t-1/3)}return Me.colorSpaceToWorking(this,r),this}setStyle(t,e=ni){function n(s){s!==void 0&&parseFloat(s)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){let n=Up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return Me.workingToColorSpace(Rn.copy(this),t),Math.round(_e(Rn.r*255,0,255))*65536+Math.round(_e(Rn.g*255,0,255))*256+Math.round(_e(Rn.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,r=Rn.g,s=Rn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=ni){Me.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,r=Rn.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(zr),xi.s===0&&(xi.h=zr.h),zr.s===0&&(zr.h=xi.h);let n=_a(xi.h,zr.h,e),r=_a(xi.s,zr.s,e),s=_a(xi.l,zr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new me;me.NAMES=Up;var Ns=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new Y,Ji=new Y,Ph=new Y,Ki=new Y,_s=new Y,vs=new Y,Rd=new Y,Ih=new Y,Dh=new Y,Lh=new Y,Nh=new Xe,Uh=new Xe,Fh=new Xe,ba=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),yi.subVectors(t,e),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){yi.subVectors(r,e),Ji.subVectors(n,e),Ph.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(Ji),l=yi.dot(Ph),c=Ji.dot(Ji),h=Ji.dot(Ph),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Fh.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Nh,s.x),a.addScaledVector(Uh,s.y),a.addScaledVector(Fh,s.z),a}static isFrontFacing(t,e,n,r){return yi.subVectors(n,e),Ji.subVectors(t,e),yi.cross(Ji).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),yi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;_s.subVectors(r,n),vs.subVectors(s,n),Ih.subVectors(t,n);let l=_s.dot(Ih),c=vs.dot(Ih);if(l<=0&&c<=0)return e.copy(n);Dh.subVectors(t,r);let h=_s.dot(Dh),f=vs.dot(Dh);if(h>=0&&f<=h)return e.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(_s,a);Lh.subVectors(t,s);let m=_s.dot(Lh),g=vs.dot(Lh);if(g>=0&&m<=g)return e.copy(s);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(vs,o);let d=h*g-m*f;if(d<=0&&f-h>=0&&m-g>=0)return Rd.subVectors(s,r),o=(f-h)/(f-h+(m-g)),e.copy(r).addScaledVector(Rd,o);let p=1/(d+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(_s,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vr=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(s,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fa),Eo.subVectors(this.max,fa),xs.subVectors(t.a,fa),ys.subVectors(t.b,fa),Ms.subVectors(t.c,fa),!Oh(i_,xs,ys,Ms,Eo)))return!1;mr.subVectors(ys,xs),gr.subVectors(Ms,ys),kr.subVectors(xs,Ms);let e=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-kr.z,kr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,kr.z,0,-kr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-kr.y,kr.x,0];return Oh(e,xs,ys,Ms,Eo)?(Co.crossVectors(mr,gr),e=[Co.x,Co.y,Co.z],Oh(e,xs,ys,Ms,Eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Mi=new Y,Ao=new vr,xs=new Y,ys=new Y,Ms=new Y,mr=new Y,gr=new Y,kr=new Y,fa=new Y,Eo=new Y,Co=new Y,Vr=new Y,i_=[1,0,0,0,1,0,0,0,1];function Oh(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Vr.fromArray(i,s);let o=r.x*Math.abs(Vr.x)+r.y*Math.abs(Vr.y)+r.z*Math.abs(Vr.z),l=t.dot(Vr),c=e.dot(Vr),h=n.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cn=new Y,Ro=new te,r_=0,Sn=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cp,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?Eu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Np(t,this.array)}};var wa=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Hn=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},s_=new vr,da=new Y,Bh=new Y,Wr=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s_.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(da,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Bh)),this.expandByPoint(da.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},a_=0,hi=new We,zh=new Xn,Ss=new Y,ei=new vr,pa=new vr,Pi=new Y,Po=new Y,Io=new Y,bn=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(R0(t)?Ta:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Hn(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,ei.min),Io.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Po.addVectors(ei.min,pa.min),Io.addVectors(ei.max,pa.max),ei.expandByPoint(Po),ei.expandByPoint(Io)):(ei.expandByPoint(pa.min),ei.expandByPoint(pa.max))}ei.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Pi.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Pi));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),Pi.add(Ss)),r=Math.max(r,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new Y,l[B]=new Y;let h=new Y,f=new Y,u=new Y,m=new te,g=new te,x=new te,d=new Y,p=new Y;function M(B,I,k){c[B]=c[I]=c[k]=1,h.fromBufferAttribute(n,B),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,k),m.fromBufferAttribute(s,B),g.fromBufferAttribute(s,I),x.fromBufferAttribute(s,k),f.sub(h),u.sub(h),g.sub(m),x.sub(m);let W=1/(g.x*x.y-x.x*g.y);isFinite(W)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(W),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(W),o[B].add(d),o[I].add(d),o[k].add(d),l[B].add(p),l[I].add(p),l[k].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let B=0,I=C.length;B<I;++B){let k=C[B],W=k.start,U=k.count;for(let X=W,K=Math.min(t.count,W+U);X<K;X+=3)M(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let E=new Y,D=new Y,T=new Y,y=new Y;function w(B){T.fromBufferAttribute(r,B),y.copy(T);let I=o[B];E.copy(I),E.sub(T.multiplyScalar(T.dot(I))).normalize(),E.lengthSq()===0&&(Math.abs(y.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(y,E).normalize()),D.crossVectors(y,I);let W=D.dot(l[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,W)}for(let B=0,I=n.count;B<I;++B)c[B]&&w(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let r=new Y,s=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new Sn(u,h,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kh=new Y,o_=new Y,l_=new ce,Nn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=kh.subVectors(n,e).cross(o_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(kh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||l_.getNormalMatrix(t),r=this.coplanarPoint(kh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},c_=0,Ui=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=zs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=ru,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var tr=new Y,Vh=new Y,Do=new Y,Lo=new Y,xr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tr.copy(this.origin).addScaledVector(this.direction,e),tr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Vh.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(Vh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Do),o=Lo.dot(this.direction),l=-Lo.dot(Do),c=Lo.lengthSq(),h=Math.abs(1-a*a),f,u,m,g;if(h>0)if(f=a*l-o,u=a*o-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vh).addScaledVector(Do,u),m}intersectSphere(t,e){if(t.radius<0)return null;tr.subVectors(t.center,this.origin);let n=tr.dot(this.direction),r=tr.dot(tr)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,tr)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,p=n.x-a.x,M=n.y-a.y,C=n.z-a.z,E=Math.abs(l),D=Math.abs(c),T=Math.abs(h),y,w,B,I,k,W,U,X,K,et,q,ot;if(E>=D&&E>=T?(B=l,W=f,K=g,ot=p,l>=0?(y=c,w=h,I=u,k=m,U=x,X=d,et=M,q=C):(y=h,w=c,I=m,k=u,U=d,X=x,et=C,q=M)):D>=T?(B=c,W=u,K=x,ot=M,c>=0?(y=h,w=l,I=m,k=f,U=d,X=g,et=C,q=p):(y=l,w=h,I=f,k=m,U=g,X=d,et=p,q=C)):(B=h,W=m,K=d,ot=C,h>=0?(y=l,w=c,I=f,k=u,U=g,X=x,et=p,q=M):(y=c,w=l,I=u,k=f,U=x,X=g,et=M,q=p)),B===0)return null;let Q=y/B,ut=w/B,wt=1/B,Nt=I-Q*W,Qt=k-ut*W,nt=U-Q*K,xt=X-ut*K,Ut=et-Q*ot,qt=q-ut*ot,Ct=Ut*xt-qt*nt,ie=Nt*qt-Qt*Ut,Oe=nt*Qt-xt*Nt;if(r){if(Ct<0||ie<0||Oe<0)return null}else if((Ct<0||ie<0||Oe<0)&&(Ct>0||ie>0||Oe>0))return null;let jt=Ct+ie+Oe;if(jt===0)return null;let xe=wt*(Ct*W+ie*K+Oe*ot);return(jt>0?xe<0:xe>0)?null:this.at(xe/jt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xr=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new We,Gr=new xr,No=new Wr,Id=new Y,Uo=new Y,Fo=new Y,Oo=new Y,Dd=new Y,Ld=new Y,Nd=new Y,Bo=new te,zo=new te,ko=new te,Gh=new Xe,Vo=new Xe,Ud=new Y,Go=new Y,wn=class extends Xn{constructor(t=new bn,e=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],o=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Vo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Gh.fromBufferAttribute(a[c],e),o?Vo.addScaledVector(Gh,f):Vo.addScaledVector(Gh.sub(n),f))}n.add(Vo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),Gr.copy(t.ray).recast(t.near),!(No.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(No,Id)===null||Gr.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Pd.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],p=a[d.materialIndex],M=Math.max(d.start,m.start),C=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let E=M,D=C;E<D;E+=3){let T=o.getX(E),y=o.getX(E+1),w=o.getX(E+2);r=Ho(this,p,t,n,c,h,f,T,y,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let M=o.getX(d),C=o.getX(d+1),E=o.getX(d+2);r=Ho(this,a,t,n,c,h,f,M,C,E),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],p=a[d.materialIndex],M=Math.max(d.start,m.start),C=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let E=M,D=C;E<D;E+=3){let T=E,y=E+1,w=E+2;r=Ho(this,p,t,n,c,h,f,T,y,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let M=d,C=d+1,E=d+2;r=Ho(this,a,t,n,c,h,f,M,C,E),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}};function h_(i,t,e,n,r,s,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Fi,o),l===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:i}}function Ho(i,t,e,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,Uo),i.getVertexAttribute("position",l,Fo),i.getVertexAttribute("position",c,Oo);let h=h_(i,t,e,n,Uo,Fo,Oo,Ud);if(h){let f=new Y;ba.getBarycoord(Ud,Uo,Fo,Oo,f),r&&(i.getVertexAttribute("uv",o,Bo),i.getVertexAttribute("uv",l,zo),i.getVertexAttribute("uv",c,ko),h.uv=new te().addScaledVector(Bo,f.x).addScaledVector(zo,f.y).addScaledVector(ko,f.z)),s&&(i.getVertexAttribute("uv1",o,Bo),i.getVertexAttribute("uv1",l,zo),i.getVertexAttribute("uv1",c,ko),h.uv1=new te().addScaledVector(Bo,f.x).addScaledVector(zo,f.y).addScaledVector(ko,f.z)),a&&(i.getVertexAttribute("normal",o,Dd),i.getVertexAttribute("normal",l,Ld),i.getVertexAttribute("normal",c,Nd),h.normal=new Y().addScaledVector(Dd,f.x).addScaledVector(Ld,f.y).addScaledVector(Nd,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};ba.getNormal(Uo,Fo,Oo,u.normal),h.face=u,h.barycoord=f}return h}var fl=class extends Wn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=en,h=en,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=new Wr,u_=new te(.5,.5),Wo=new Y,yr=class{constructor(t=new Nn,e=new Nn,n=new Nn,r=new Nn,s=new Nn,a=new Nn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],m=s[7],g=s[8],x=s[9],d=s[10],p=s[11],M=s[12],C=s[13],E=s[14],D=s[15];if(r[0].setComponents(c-a,m-h,p-g,D-M).normalize(),r[1].setComponents(c+a,m+h,p+g,D+M).normalize(),r[2].setComponents(c+o,m+f,p+x,D+C).normalize(),r[3].setComponents(c-o,m-f,p-x,D-C).normalize(),n)r[4].setComponents(l,u,d,E).normalize(),r[5].setComponents(c-l,m-u,p-d,D-E).normalize();else if(r[4].setComponents(c-l,m-u,p-d,D-E).normalize(),e===ui)r[5].setComponents(c+l,m+u,p+d,D+E).normalize();else if(e===Cs)r[5].setComponents(l,u,d,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);let e=u_.distanceTo(t.center);return Hr.radius=.7071067811865476+e,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Wo.x=r.normal.x>0?t.max.x:t.min.x,Wo.y=r.normal.y>0?t.max.y:t.min.y,Wo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fd=new We,dl=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Fd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new yr),n[r].setFromProjectionMatrix(Fd,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new yr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Us=class extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pl=new Y,ml=new Y,Od=new We,ma=new xr,Xo=new Wr,Hh=new Y,Bd=new Y,gl=class extends Xn{constructor(t=new bn,e=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)pl.fromBufferAttribute(e,r-1),ml.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=pl.distanceTo(ml);t.setAttribute("lineDistance",new Hn(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Xo.radius+=s,t.ray.intersectsSphere(Xo)===!1)return;Od.copy(r).invert(),ma.copy(t.ray).applyMatrix4(Od);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=m,d=g-1;x<d;x+=c){let p=h.getX(x),M=h.getX(x+1),C=qo(this,t,ma,l,p,M,x);C&&e.push(C)}if(this.isLineLoop){let x=h.getX(g-1),d=h.getX(m),p=qo(this,t,ma,l,x,d,g-1);p&&e.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=m,d=g-1;x<d;x+=c){let p=qo(this,t,ma,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=qo(this,t,ma,l,g-1,m,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function qo(i,t,e,n,r,s,a){let o=i.geometry.attributes.position;if(pl.fromBufferAttribute(o,r),ml.fromBufferAttribute(o,s),e.distanceSqToSegment(pl,ml,Hh,Bd)>n)return;Hh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hh);if(!(c<t.near||c>t.far))return{distance:c,point:Bd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zd=new Y,kd=new Y,Aa=class extends gl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)zd.fromBufferAttribute(e,r),kd.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+zd.distanceTo(kd);t.setAttribute("lineDistance",new Hn(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ea=class extends Wn{constructor(t=[],e=sr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var rr=class extends Wn{constructor(t,e,n=bi,r,s,a,o=en,l=en,c,h=Ni,f=1){if(h!==Ni&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends rr{constructor(t,e=bi,n=sr,r,s,a=en,o=en,l,c=Ni){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ra=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mr=class i extends bn{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Hn(c,3)),this.setAttribute("normal",new Hn(h,3)),this.setAttribute("uv",new Hn(f,2));function g(x,d,p,M,C,E,D,T,y,w,B){let I=E/y,k=D/w,W=E/2,U=D/2,X=T/2,K=y+1,et=w+1,q=0,ot=0,Q=new Y;for(let ut=0;ut<et;ut++){let wt=ut*k-U;for(let Nt=0;Nt<K;Nt++){let Qt=Nt*I-W;Q[x]=Qt*M,Q[d]=wt*C,Q[p]=X,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[d]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(Nt/y),f.push(1-ut/w),q+=1}}for(let ut=0;ut<w;ut++)for(let wt=0;wt<y;wt++){let Nt=u+wt+K*ut,Qt=u+wt+K*(ut+1),nt=u+(wt+1)+K*(ut+1),xt=u+(wt+1)+K*ut;l.push(Nt,Qt,xt),l.push(Qt,nt,xt),ot+=6}o.addGroup(m,ot,B),m+=ot,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class i extends bn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,f=t/o,u=e/l,m=[],g=[],x=[],d=[];for(let p=0;p<h;p++){let M=p*u-a;for(let C=0;C<c;C++){let E=C*f-s;g.push(E,-M,0),x.push(0,0,1),d.push(C/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let C=M+c*p,E=M+c*(p+1),D=M+1+c*(p+1),T=M+1+c*p;m.push(C,E,T),m.push(E,D,T)}this.setIndex(m),this.setAttribute("position",new Hn(g,3)),this.setAttribute("normal",new Hn(x,3)),this.setAttribute("uv",new Hn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pa=class extends Ui{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new me(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Jr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Vd(r))r.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Vd(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Jr(i[e]);for(let r in n)t[r]=n[r]}return t}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Fp={clone:Jr,merge:Pn},d_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d_,this.fragmentShader=p_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=f_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(r.value);break;case"v2":this.uniforms[n].value=new te().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(r.value);break;case"m4":this.uniforms[n].value=new We().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_l=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ia=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vl=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var br=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends br{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:s=t,o=2*e-n;break;case Yh:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,l=2*n-e;break;case Yh:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(r-e),x=g*g,d=x*g,p=-u*d+2*u*x-u*g,M=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*g+1,C=(-1-m)*d+(1.5+m)*x+.5*g,E=m*d-m*x;for(let D=0;D!==o;++D)s[D]=p*a[h+D]+M*a[c+D]+C*a[l+D]+E*a[f+D];return s}},Ml=class extends br{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},Sl=class extends br{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},bl=class extends br{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(r-e),x=1-g;for(let d=0;d!==o;++d)s[d]=a[c+d]*x+a[l+d]*g;return s}let u=o*2,m=t-1;for(let g=0;g!==o;++g){let x=a[c+g],d=a[l+g],p=m*u+g*2,M=f[p],C=f[p+1],E=t*u+g*2,D=h[E],T=h[E+1],y=g_(n,e,M,D,r);s[g]=Op(y,x,C,T,d)}return s}};function Op(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function m_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function g_(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=Op(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=m_(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var si=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),$o(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;$o(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;$o(this.settings)&&(Hd(this.settings.inTangents,t),Hd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&I0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Jo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,$o(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=ll;var wr=class extends si{constructor(t,e,n){super(t,e,n)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=va;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends si{constructor(t,e,n,r){super(t,e,n,r)}};wl.prototype.ValueTypeName="color";var Tl=class extends si{constructor(t,e,n,r){super(t,e,n,r)}};Tl.prototype.ValueTypeName="number";var Al=class extends br{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(s,0,a,c-o,a,c,l);return s}},Da=class extends si{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends si{constructor(t,e,n){super(t,e,n)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=va;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends si{constructor(t,e,n,r){super(t,e,n,r)}};El.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new Cl,Rl=class{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pl=class extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Wh=new We,Wd=new Y,Xd=new Y,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new Y,Zo=new ii,Ii=new Y,La=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,Zo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yo,Zo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Ii.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_r=new Y,qd=new te,$d=new te,Un=class extends La{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,e){return this.getViewBounds(t,qd,$d),e.subVectors($d,qd)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Na=class extends La{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends Il{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Pl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ws=-90,Ts=1,Fs=class extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(ws,Ts,t,e);r.layers=this.layers,this.add(r);let s=new Un(ws,Ts,t,e);s.layers=this.layers,this.add(s);let a=new Un(ws,Ts,t,e);a.layers=this.layers,this.add(a);let o=new Un(ws,Ts,t,e);o.layers=this.layers,this.add(o);let l=new Un(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new Un(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dl=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",__=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",v_="[^"+Pu.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",Iu),y_=/(WCOD+)?/.source.replace("WCOD",v_),M_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),S_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),b_=new RegExp("^"+x_+y_+M_+S_+"$"),w_=["material","materials","bones","map"],jo=["__proto__","constructor","prototype"],jh=class{constructor(t,e,n){let r=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(__,"")}static parseTrackName(t){let e=b_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);w_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(jo.includes(n)||jo.includes(e.objectIndex)||jo.includes(r)||jo.includes(s)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=jh;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pb=new Float32Array(1);var Yd=new We,Fa=class{constructor(t,e,n=0,r=1/0){this.ray=new xr(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(t,e=!0,n=[]){return Jh(t,this,n,e),n.sort(Zd),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Jh(t[r],this,n,e);return n.sort(Zd),n}};function Zd(i,t){return i.distance-t.distance}function Jh(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Jh(s[a],t,e,!0)}}var Os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ou=class Ou{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Ou.prototype.isMatrix2=!0;var Kh=Ou;var Oa=class extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Du(i,t,e,n){let r=T_(n);switch(e){case vu:return i*t;case yu:return i*t/r.components*r.byteLength;case Bl:return i*t/r.components*r.byteLength;case Rr:return i*t*2/r.components*r.byteLength;case zl:return i*t*2/r.components*r.byteLength;case xu:return i*t*3/r.components*r.byteLength;case Ti:return i*t*4/r.components*r.byteLength;case kl:return i*t*4/r.components*r.byteLength;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Wl:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case Hl:return Math.max(i,8)*Math.max(t,8)/2;case Xl:case ql:case Yl:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:case Xa:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qa:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T_(i){switch(i){case qn:case pu:return{byteLength:1,components:1};case ks:case mu:case wi:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case bi:case Ul:case pi:return{byteLength:4,components:1};case gu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function am(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function E_(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(r);let m=0;for(let g=1;g<u.length;g++){let x=u[m],d=u[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++m,u[m]=d)}u.length=m+1;for(let g=0,x=u.length;g<x;g++){let d=u[g];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,P_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,U_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,O_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,V_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,G_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,K_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Av=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ov=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ux=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Kx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ty=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ny=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ry=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:C_,alphahash_pars_fragment:R_,alphamap_fragment:P_,alphamap_pars_fragment:I_,alphatest_fragment:D_,alphatest_pars_fragment:L_,aomap_fragment:N_,aomap_pars_fragment:U_,batching_pars_vertex:F_,batching_vertex:O_,begin_vertex:B_,beginnormal_vertex:z_,bsdfs:k_,iridescence_fragment:V_,bumpmap_pars_fragment:G_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:q_,color_fragment:$_,color_pars_fragment:Y_,color_pars_vertex:Z_,color_vertex:j_,common:J_,defaultnormal_vertex:K_,displacementmap_pars_vertex:Q_,displacementmap_vertex:tv,emissivemap_fragment:ev,emissivemap_pars_fragment:nv,colorspace_fragment:iv,colorspace_pars_fragment:rv,envmap_fragment:sv,envmap_common_pars_fragment:av,envmap_pars_fragment:ov,envmap_pars_vertex:lv,envmap_physical_pars_fragment:xv,envmap_vertex:cv,fog_vertex:hv,fog_pars_vertex:uv,fog_fragment:fv,fog_pars_fragment:dv,gradientmap_pars_fragment:pv,lightmap_pars_fragment:mv,lights_lambert_fragment:gv,lights_lambert_pars_fragment:_v,lights_pars_begin:vv,lights_toon_fragment:yv,lights_toon_pars_fragment:Mv,lights_phong_fragment:Sv,lights_phong_pars_fragment:bv,lights_physical_fragment:wv,lights_physical_pars_fragment:Tv,lights_fragment_begin:Av,lights_fragment_maps:Ev,lights_fragment_end:Cv,lightprobes_pars_fragment:Rv,logdepthbuf_fragment:Pv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Dv,logdepthbuf_vertex:Lv,map_fragment:Nv,map_pars_fragment:Uv,map_particle_fragment:Fv,map_particle_pars_fragment:Ov,metalnessmap_fragment:Bv,metalnessmap_pars_fragment:zv,morphinstance_vertex:kv,morphcolor_vertex:Vv,morphnormal_vertex:Gv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Wv,normal_fragment_begin:Xv,normal_fragment_maps:qv,normal_pars_fragment:$v,normal_pars_vertex:Yv,normal_vertex:Zv,normalmap_pars_fragment:jv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:tx,opaque_fragment:ex,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:rx,dithering_fragment:sx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:fx,skinbase_vertex:dx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:_x,specularmap_pars_fragment:vx,tonemapping_fragment:xx,tonemapping_pars_fragment:yx,transmission_fragment:Mx,transmission_pars_fragment:Sx,uv_pars_fragment:bx,uv_pars_vertex:wx,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Ex,background_frag:Cx,backgroundCube_vert:Rx,backgroundCube_frag:Px,cube_vert:Ix,cube_frag:Dx,depth_vert:Lx,depth_frag:Nx,distance_vert:Ux,distance_frag:Fx,equirect_vert:Ox,equirect_frag:Bx,linedashed_vert:zx,linedashed_frag:kx,meshbasic_vert:Vx,meshbasic_frag:Gx,meshlambert_vert:Hx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:$x,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:jx,meshphysical_vert:Jx,meshphysical_frag:Kx,meshtoon_vert:Qx,meshtoon_frag:ty,points_vert:ey,points_frag:ny,shadow_vert:iy,shadow_frag:ry,sprite_vert:sy,sprite_frag:ay},ja=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ea(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Mr(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:$r});s.uniforms.tEquirect.value=e;let a=new wn(r,s),o=e.minFilter;return e.minFilter===Zr&&(e.minFilter=Fn),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},yc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new wn(new Mr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===sr||t.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(i,t,e){return new ja(i,{minFilter:Zr,generateMipmaps:t,type:wi,colorSpace:xa,depthBuffer:e})}function Ws(i,t,e){return new fi({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Tn,blending:$r,depthTest:!1,depthWrite:!1})}function zp(i){return Ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kp(i){return Ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oy=256,Vp=256,ly=512,ku=class{constructor(t){this._cubeMapGenerator=new yc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max($a(6/s),16),oy),o=Math.min(2*a,Vp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Mc(a,!1,!1),n.texture.minFilter=Fn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===sr||t.mapping===Cr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max($a(r),Vp),ly);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function cy(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ot={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ki={basic:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Pn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Pn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Pn([Ot.points,Ot.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Pn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Pn([Ot.common,Ot.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Pn([Ot.sprite,Ot.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Pn([Ot.common,Ot.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Pn([Ot.lights,Ot.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ki.physical={uniforms:Pn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var vc={r:0,b:0,g:0},hy=new We,om=new ce;om.set(-1,0,0,0,1,0,0,0,1);function uy(i,t,e,n,r,s){let a=new me(0),o=r===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,g=null;function x(D){let T=D.isScene===!0?D.background:null;if(T&&T.isTexture){let y=T.mapping;(y===sr||y===Cr||y===za||y===ka)&&D.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=d(D):T=t.get(T)}return T}function d(D){let T=D.background,y=m.get(D);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},m.set(D,y));let w=D.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==w){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new ku(i)),y.renderTarget=g.fromTexture(T,w,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function p(D){let T=!1,y=x(D);y===null?C(a,o):y&&y.isColor&&(C(y,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(D,T){let y=x(T);y&&y.isCubeTexture?(c===void 0&&(c=new wn(new Mr(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Jr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(om),c.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ie,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new wn(new Sr(2,2),new fi({name:"BackgroundMaterial",uniforms:Jr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function C(D,T){D.getRGB(vc,Ru(i)),e.buffers.color.setClear(vc.r,vc.g,vc.b,T,s)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(D,T=1){a.set(D),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,C(a,o)},render:p,addToRenderList:M,dispose:E}}function fy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(k,W,U,X,K){let et=!1,q=f(k,X,U,W);s!==q&&(s=q,c(s.object)),et=m(k,X,U,K),et&&g(k,X,U,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,E(k,W,U,X),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function f(k,W,U,X){let K=X.wireframe===!0,et=n[W.id];et===void 0&&(et={},n[W.id]=et);let q=k.isInstancedMesh===!0?k.id:0,ot=et[q];ot===void 0&&(ot={},et[q]=ot);let Q=ot[U.id];Q===void 0&&(Q={},ot[U.id]=Q);let ut=Q[K];return ut===void 0&&(ut=u(l()),Q[K]=ut),ut}function u(k){let W=[],U=[],X=[];for(let K=0;K<e;K++)W[K]=0,U[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:U,attributeDivisors:X,object:k,attributes:{},index:null}}function m(k,W,U,X){let K=s.attributes,et=W.attributes,q=0,ot=U.getAttributes();for(let Q in ot)if(ot[Q].location>=0){let wt=K[Q],Nt=et[Q];if(Nt===void 0&&(Q==="instanceMatrix"&&k.instanceMatrix&&(Nt=k.instanceMatrix),Q==="instanceColor"&&k.instanceColor&&(Nt=k.instanceColor)),wt===void 0||wt.attribute!==Nt||Nt&&wt.data!==Nt.data)return!0;q++}return s.attributesNum!==q||s.index!==X}function g(k,W,U,X){let K={},et=W.attributes,q=0,ot=U.getAttributes();for(let Q in ot)if(ot[Q].location>=0){let wt=et[Q];wt===void 0&&(Q==="instanceMatrix"&&k.instanceMatrix&&(wt=k.instanceMatrix),Q==="instanceColor"&&k.instanceColor&&(wt=k.instanceColor));let Nt={};Nt.attribute=wt,wt&&wt.data&&(Nt.data=wt.data),K[Q]=Nt,q++}s.attributes=K,s.attributesNum=q,s.index=X}function x(){let k=s.newAttributes;for(let W=0,U=k.length;W<U;W++)k[W]=0}function d(k){p(k,0)}function p(k,W){let U=s.newAttributes,X=s.enabledAttributes,K=s.attributeDivisors;U[k]=1,X[k]===0&&(i.enableVertexAttribArray(k),X[k]=1),K[k]!==W&&(i.vertexAttribDivisor(k,W),K[k]=W)}function M(){let k=s.newAttributes,W=s.enabledAttributes;for(let U=0,X=W.length;U<X;U++)W[U]!==k[U]&&(i.disableVertexAttribArray(U),W[U]=0)}function C(k,W,U,X,K,et,q){q===!0?i.vertexAttribIPointer(k,W,U,K,et):i.vertexAttribPointer(k,W,U,X,K,et)}function E(k,W,U,X){x();let K=X.attributes,et=U.getAttributes(),q=W.defaultAttributeValues;for(let ot in et){let Q=et[ot];if(Q.location>=0){let ut=K[ot];if(ut===void 0&&(ot==="instanceMatrix"&&k.instanceMatrix&&(ut=k.instanceMatrix),ot==="instanceColor"&&k.instanceColor&&(ut=k.instanceColor)),ut!==void 0){let wt=ut.normalized,Nt=ut.itemSize,Qt=t.get(ut);if(Qt===void 0)continue;let nt=Qt.buffer,xt=Qt.type,Ut=Qt.bytesPerElement,qt=xt===i.INT||xt===i.UNSIGNED_INT||ut.gpuType===Ul;if(ut.isInterleavedBufferAttribute){let Ct=ut.data,ie=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Oe=ut.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let jt=0;jt<Q.locationSize;jt++)p(Q.location+jt,Ct.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let jt=0;jt<Q.locationSize;jt++)d(Q.location+jt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let jt=0;jt<Q.locationSize;jt++)C(Q.location+jt,Nt/Q.locationSize,xt,wt,ie*Ut,(Oe+Nt/Q.locationSize*jt)*Ut,qt)}else{if(ut.isInstancedBufferAttribute){for(let Ct=0;Ct<Q.locationSize;Ct++)p(Q.location+Ct,ut.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ct=0;Ct<Q.locationSize;Ct++)d(Q.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Ct=0;Ct<Q.locationSize;Ct++)C(Q.location+Ct,Nt/Q.locationSize,xt,wt,Nt*Ut,Nt/Q.locationSize*Ct*Ut,qt)}}else if(q!==void 0){let wt=q[ot];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(Q.location,wt);break;case 3:i.vertexAttrib3fv(Q.location,wt);break;case 4:i.vertexAttrib4fv(Q.location,wt);break;default:i.vertexAttrib1fv(Q.location,wt)}}}}M()}function D(){B();for(let k in n){let W=n[k];for(let U in W){let X=W[U];for(let K in X){let et=X[K];for(let q in et)h(et[q].object),delete et[q];delete X[K]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let W=n[k.id];for(let U in W){let X=W[U];for(let K in X){let et=X[K];for(let q in et)h(et[q].object),delete et[q];delete X[K]}}delete n[k.id]}function y(k){for(let W in n){let U=n[W];for(let X in U){let K=U[X];if(K[k.id]===void 0)continue;let et=K[k.id];for(let q in et)h(et[q].object),delete et[q];delete K[k.id]}}}function w(k){for(let W in n){let U=n[W],X=k.isInstancedMesh===!0?k.id:0,K=U[X];if(K!==void 0){for(let et in K){let q=K[et];for(let ot in q)h(q[ot].object),delete q[ot];delete K[et]}delete U[X],Object.keys(U).length===0&&delete n[W]}}}function B(){I(),a=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:I,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:d,disableUnusedAttributes:M}}function dy(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function py(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Ti&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==qn&&y!==pi&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:E,maxSamples:D,samples:T}}function my(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Nn,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||r;return r=u,n=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!d)s?h(null):c();else{let M=s?0:n,C=M*4,E=p.clippingState||null;l.value=E,E=h(g,u,C,m);for(let D=0;D!==C;++D)E[D]=e[D];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let p=m+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<p)&&(d=new Float32Array(p));for(let C=0,E=m;C!==x;++C,E+=4)a.copy(f[C]).applyMatrix4(M,o),a.normal.toArray(d,E),d[E+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var Gp=256,gy=3,_y=20,lm=256,cm=16,vy=3,xy=new Y,yy=new me,Hs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=xy}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(yy));let d=new Fs(n,r,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gp,$a(t))}_fromTexture(t,e){t.mapping===sr||t.mapping===Cr?this._setSize(t.image.length===0?Gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mc(t,!1,!1),n=Math.log2(t)-gy;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=My(),this._integrationMaterial=Sy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/cm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-vy)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(lm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=by());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function My(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sy(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function by(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_y}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wy(i){let t=new WeakMap,e=new WeakMap,n=null;function r(u,m=!1){return u==null?null:m?a(u):s(u)}function s(u){if(u&&u.isTexture){let m=u.mapping;if(m===za||m===ka)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new ja(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===za||m===ka,x=m===sr||m===Cr;if(g||x){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Hs(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let M=u.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Hs(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===za?u.mapping=sr:m===ka&&(u.mapping=Cr),u}function l(u){let m=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function Ty(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Li("WebGLRenderer: "+n+" extension not supported."),r}}}function Ay(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let x=s.get(g);x&&(t.remove(x),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function f(g){let x=g.index,d=g.attributes.position,p=0;if(d===void 0)return;let M=x!==null?x.count:d.count-1,C=d.count>=65535?Ta:wa,E=new C(Math.ceil(M/3)*6,1),D=E.array;if(x!==null){let y=x.array;p=x.version;for(let w=0,B=0;w<M;w+=3){let I=y[w+0],k=y[w+1],W=y[w+2];D[B++]=I,D[B++]=k,D[B++]=k,D[B++]=W,D[B++]=W,D[B++]=I}}else{p=d.version;for(let y=0,w=0;y<M;y+=3){let B=y+0,I=y+1,k=y+2;D[w++]=B,D[w++]=I,D[w++]=I,D[w++]=k,D[w++]=k,D[w++]=B}}E.version=p;let T=s.get(g);T&&t.remove(T),s.set(g,E)}function u(g){let x=s.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&f(g)}else f(g);return s.get(g)}function m(){for(let g in r){let x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Ey(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,s,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,s,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,m);let x=0;for(let d=0;d<m;d++)x+=u[d];e.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Ry(i,t,e){let n=new WeakMap,r=new Xe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let B=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;m===!0&&(C=1),g===!0&&(C=2),x===!0&&(C=3);let E=o.attributes.position.count*C,D=1;E>t.maxTextureSize&&(D=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let T=new Float32Array(E*D*4*f),y=new Sa(T,E,D,f);y.type=pi,y.needsUpdate=!0;let w=C*4;for(let I=0;I<f;I++){let k=d[I],W=p[I],U=M[I],X=E*D*4*I;for(let K=0;K<k.count;K++){let et=K*w;m===!0&&(r.fromBufferAttribute(k,K),T[X+et+0]=r.x,T[X+et+1]=r.y,T[X+et+2]=r.z,T[X+et+3]=0),g===!0&&(r.fromBufferAttribute(W,K),T[X+et+4]=r.x,T[X+et+5]=r.y,T[X+et+6]=r.z,T[X+et+7]=0),x===!0&&(r.fromBufferAttribute(U,K),T[X+et+8]=r.x,T[X+et+9]=r.y,T[X+et+10]=r.z,T[X+et+11]=U.itemSize===4?r.w:1)}}u={count:f,texture:y,size:new te(E,D)},n.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Py(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Iy={[au]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[Ba]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function Dy(i,t,e,n,r,s){let a=new ri(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new bn;h.setAttribute("position",new Hn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Hn([0,2,0,0,2,0],2));let f=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new wn(h,f),m=new Na(-1,1,1,-1,0,1),g=null,x=null,d=!1,p,M=null,C=[],E=!1,D=performance.now();this.setSize=function(T,y){a.setSize(T,y),o!==null&&o.setSize(T,y),l!==null&&l.setSize(T,y);for(let w=0;w<C.length;w++){let B=C[w];B.setSize&&B.setSize(T,y)}},this.setEffects=function(T){C=T,E=C.length>0&&C[0].isRenderPass===!0;let y=a.width,w=a.height;C.length>0&&o===null&&(o=new ri(y,w,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new ri(y,w,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&C.some(I=>I.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new rr(y,w),s===!0&&(c.format=Bi,c.type=jr)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let I=0;I<C.length;I++){let k=C[I];k.setSize&&k.setSize(y,w),B&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,y){if(d||T.toneMapping===Oi&&C.length===0)return!1;if(M=y,y!==null){let w=y.width,B=y.height;(a.width!==w||a.height!==B)&&this.setSize(w,B)}return E===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=p,d=!0;let y=performance.now(),w=(y-D)/1e3;D=y;let B=a,I=o;for(let k=0;k<C.length;k++){let W=C[k];W.enabled!==!1&&(W.render(T,I,B,w),W.needsSwap!==!1&&(B=I,I=I===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,f.defines={},Me.getTransfer(g)===Ie&&(f.defines.SRGB_TRANSFER="");let k=Iy[x];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(M),T.render(u,m),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var hm=new Wn,um=new rr(1,1),fm=new Ca(1),dm=new Sa,pm=new ul,mm=new Ea,Hp=[],Wp=[],Xp=new Float32Array(16),qp=new Float32Array(9),$p=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Hp[r];if(s===void 0&&(s=new Float32Array(r),Hp[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bc(i,t){let e=Wp[t];e===void 0&&(e=new Int32Array(t),Wp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function Oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;$p.set(n),i.uniformMatrix2fv(this.addr,!1,$p),dn(e,n)}}function By(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;qp.set(n),i.uniformMatrix3fv(this.addr,!1,qp),dn(e,n)}}function zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Xp.set(n),i.uniformMatrix4fv(this.addr,!1,Xp),dn(e,n)}}function ky(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function Wy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function wc(i){return i.version===0&&(i.compareFunction=bu,i.needsUpdate=!0),i}function Yy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=wc(um):s=hm,e.setTexture2D(t||s,r)}function Zy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||pm,r)}function jy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=wc(fm):s=mm,e.setTextureCube(t||s,r)}function Jy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||dm,r)}function Ky(i){switch(i){case 5126:return Ly;case 35664:return Ny;case 35665:return Uy;case 35666:return Fy;case 35674:return Oy;case 35675:return By;case 35676:return zy;case 5124:case 35670:return ky;case 35667:case 35671:return Vy;case 35668:case 35672:return Gy;case 35669:case 35673:return Hy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Jy}}function Qy(i,t){i.uniform1fv(this.addr,t)}function tM(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function eM(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function nM(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function iM(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rM(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sM(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function aM(i,t){i.uniform1iv(this.addr,t)}function oM(i,t){i.uniform2iv(this.addr,t)}function lM(i,t){i.uniform3iv(this.addr,t)}function cM(i,t){i.uniform4iv(this.addr,t)}function hM(i,t){i.uniform1uiv(this.addr,t)}function uM(i,t){i.uniform2uiv(this.addr,t)}function fM(i,t){i.uniform3uiv(this.addr,t)}function dM(i,t){i.uniform4uiv(this.addr,t)}function pM(i,t,e){let n=this.cache,r=t.length,s=bc(e,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=wc(um):a=hm;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function mM(i,t,e){let n=this.cache,r=t.length,s=bc(e,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||pm,s[a])}function gM(i,t,e){let n=this.cache,r=t.length,s=bc(e,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wc(fm):a=mm;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function _M(i,t,e){let n=this.cache,r=t.length,s=bc(e,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||dm,s[a])}function vM(i){switch(i){case 5126:return Qy;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return rM;case 35676:return sM;case 5124:case 35670:return aM;case 35667:case 35671:return oM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return _M}}var Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ky(e.type)}},Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vM(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function Yp(i,t){i.seq.push(t),i.map[t.id]=t}function xM(i,t,e){let n=i.name,r=n.length;for(Bu.lastIndex=0;;){let s=Bu.exec(n),a=Bu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Yp(e,c===void 0?new Vu(o,i,t):new Gu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Hu(o),Yp(e,f)),e=f}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Zp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yM=37297,MM=0;function SM(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jp=new ce;function bM(i){Me._getMatrix(jp,Me.workingColorSpace,i);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+SM(i.getShaderSource(t),o)}else return s}function wM(i,t){let e=bM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TM={[au]:"Linear",[ou]:"Reinhard",[lu]:"Cineon",[cu]:"ACESFilmic",[uu]:"AgX",[Ba]:"Neutral",[hu]:"Custom"};function AM(i,t){let e=TM[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xc=new Y;function EM(){Me.getLuminanceCoefficients(xc);let i=xc.x.toFixed(4),t=xc.y.toFixed(4),e=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function RM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function PM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Za(i){return i!==""}function Kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(IM,DM)}function DM(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(i){return i.replace(LM,NM)}function NM(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function em(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var UM={[qr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function FM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OM={[Cr]:"ENVMAP_MODE_REFRACTION"};function BM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zM={[su]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function kM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zM[i.combine]||"ENVMAP_BLENDING_NONE"}function VM(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=FM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=BM(e),f=kM(e),u=CM(e),m=RM(s),g=r.createProgram(),x,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Za).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Za).join(`
`),d.length>0&&(d+=`
`)):(x=[em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),d=[em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ge.tonemapping_pars_fragment:"",e.toneMapping!==Oi?AM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,wM("linearToOutputTexel",e.outputColorSpace),EM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=Wu(a),a=Kp(a,e),a=Qp(a,e),o=Wu(o),o=Kp(o,e),o=Qp(o,e),a=tm(a),o=tm(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=p+x+a,C=p+d+o,E=Zp(r,r.VERTEX_SHADER,M),D=Zp(r,r.FRAGMENT_SHADER,C);r.attachShader(g,E),r.attachShader(g,D),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(I){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(g)||"",W=r.getShaderInfoLog(E)||"",U=r.getShaderInfoLog(D)||"",X=k.trim(),K=W.trim(),et=U.trim(),q=!0,ot=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,E,D);else{let Q=Jp(r,E,"vertex"),ut=Jp(r,D,"fragment");ae("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+Q+`
`+ut)}else X!==""?ne("WebGLProgram: Program Info Log:",X):(K===""||et==="")&&(ot=!1);ot&&(I.diagnostics={runnable:q,programLog:X,vertexShader:{log:K,prefix:x},fragmentShader:{log:et,prefix:d}})}r.deleteShader(E),r.deleteShader(D),y=new Gs(r,g),w=PM(r,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,yM)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=D,this}var GM=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=GM++,this.code=t,this.usedTimes=0}};function HM(i){return i===Rr||i===Xa||i===qa}function WM(i,t,e,n,r,s){let a=new Ds,o=new Xu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,B,I,k,W){let U=I.fog,X=k.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,et=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=t.get(y.envMap||K,et),ot=u[y.type],Q=n.precision;y.precision!==null&&(Q=n.getMaxPrecision(y.precision),Q!==y.precision&&ne("WebGLProgram.getParameters:",y.precision,"not supported, using",Q,"instead."));let ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=ut!==void 0?ut.length:0,Nt=0;X.morphAttributes.position!==void 0&&(Nt=1),X.morphAttributes.normal!==void 0&&(Nt=2),X.morphAttributes.color!==void 0&&(Nt=3);let Qt,nt,xt,Ut;if(ot){let Dt=ki[ot];Qt=Dt.vertexShader,nt=Dt.fragmentShader}else{Qt=y.vertexShader,nt=y.fragmentShader;let Dt=o.getVertexShaderStage(y),fe=o.getFragmentShaderStage(y);o.update(y,Dt,fe),xt=Dt.id,Ut=fe.id}let qt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),ie=k.isInstancedMesh===!0,Oe=k.isBatchedMesh===!0,jt=!!y.map,xe=!!y.matcap,we=!!q,he=we&&q.isPMREMTexture===!0,Qe=!!y.aoMap,qe=!!y.lightMap,Bn=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,Zn=!!y.displacementMap,Ze=!!y.emissiveMap,In=!!y.metalnessMap,Dn=!!y.roughnessMap,zn=y.anisotropy>0,V=y.clearcoat>0,kn=y.diffuseRoughness>0,De=y.dispersion>0,Ue=y.retroreflectivity>0,Tt=y.iridescence>0,Ve=y.sheen>0,Jt=y.transmission>0,re=zn&&!!y.anisotropyMap,R=V&&!!y.clearcoatMap,S=V&&!!y.clearcoatNormalMap,$=V&&!!y.clearcoatRoughnessMap,gt=kn&&!!y.diffuseRoughnessMap,it=Tt&&!!y.iridescenceMap,bt=Tt&&!!y.iridescenceThicknessMap,ft=Ve&&!!y.sheenColorMap,ct=Ve&&!!y.sheenRoughnessMap,rt=!!y.specularMap,At=!!y.specularColorMap,kt=!!y.specularIntensityMap,N=Jt&&!!y.transmissionMap,at=Jt&&!!y.thicknessMap,mt=!!y.gradientMap,yt=!!y.alphaMap,It=y.alphaTest>0,Lt=!!y.alphaHash,ee=!!y.extensions,pt=Oi;y.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let le=he?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Xt={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Qt,fragmentShader:nt,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:Ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Q,batching:Oe,batchingColor:Oe&&k._colorsTexture!==null,instancing:ie,instancingColor:ie&&k.instanceColor!==null,instancingMorph:ie&&k.morphTexture!==null,outputColorSpace:qt===null?i.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:jt,matcap:xe,envMap:we,envMapMode:we&&q.mapping,envMapPMREM:he,envMapMaxLod:he?le.length-1:null,envMapSize:he?le[0].width:null,aoMap:Qe,lightMap:qe,bumpMap:Bn,normalMap:ye,displacementMap:Zn,emissiveMap:Ze,normalMapObjectSpace:ye&&y.normalMapType===Mp,normalMapTangentSpace:ye&&y.normalMapType===_c,packedNormalMap:ye&&y.normalMapType===_c&&HM(y.normalMap.format),metalnessMap:In,roughnessMap:Dn,anisotropy:zn,anisotropyMap:re,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:kn,diffuseRoughnessMap:gt,dispersion:De,retroreflection:Ue,iridescence:Tt,iridescenceMap:it,iridescenceThicknessMap:bt,sheen:Ve,sheenColorMap:ft,sheenRoughnessMap:ct,specularMap:rt,specularColorMap:At,specularIntensityMap:kt,transmission:Jt,transmissionMap:N,thicknessMap:at,gradientMap:mt,opaque:y.transparent===!1&&y.blending===zs&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:It,alphaHash:Lt,combine:y.combine,mapUv:jt&&m(y.map.channel),aoMapUv:Qe&&m(y.aoMap.channel),lightMapUv:qe&&m(y.lightMap.channel),bumpMapUv:Bn&&m(y.bumpMap.channel),normalMapUv:ye&&m(y.normalMap.channel),displacementMapUv:Zn&&m(y.displacementMap.channel),emissiveMapUv:Ze&&m(y.emissiveMap.channel),metalnessMapUv:In&&m(y.metalnessMap.channel),roughnessMapUv:Dn&&m(y.roughnessMap.channel),anisotropyMapUv:re&&m(y.anisotropyMap.channel),clearcoatMapUv:R&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ct&&m(y.sheenRoughnessMap.channel),specularMapUv:rt&&m(y.specularMap.channel),specularColorMapUv:At&&m(y.specularColorMap.channel),specularIntensityMapUv:kt&&m(y.specularIntensityMap.channel),transmissionMapUv:N&&m(y.transmissionMap.channel),thicknessMapUv:at&&m(y.thicknessMap.channel),alphaMapUv:yt&&m(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ye||zn),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(jt||yt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ct,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:jt&&y.map.isVideoTexture===!0&&Me.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ze&&y.emissiveMap.isVideoTexture===!0&&Me.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===di,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)w.push(B),w.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(d(w,y),p(w,y)),w.push(y.customProgramCacheKey),w.join()}function d(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function p(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let w=u[y.type],B;if(w){let I=ki[w];B=Fp.clone(I.uniforms)}else B=y.uniforms;return B}function C(y,w){let B=h.get(w);return B!==void 0?++B.usedTimes:(B=new VM(i,w,y,r),c.push(B),h.set(w,B)),B}function E(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function D(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:C,releaseProgram:E,releaseShaderCache:D,programs:c,dispose:T}}function XM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function qM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function im(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,x,d,p){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:p},i[t]=M):(M.id=u.id,M.object=u,M.geometry=m,M.material=g,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=d,M.group=p),t++,M}function l(u,m,g,x,d,p,M){M.reversedDepth===!0&&(d=-d);let C=o(u,m,g,x,d,p);g.transmission>0?n.push(C):g.transparent===!0?r.push(C):e.push(C)}function c(u,m,g,x,d,p){let M=o(u,m,g,x,d,p);g.transmission>0?n.unshift(M):g.transparent===!0?r.unshift(M):e.unshift(M)}function h(u,m){e.length>1&&e.sort(u||qM),n.length>1&&n.sort(m||nm),r.length>1&&r.sort(m||nm)}function f(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function $M(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new im,i.set(n,[a])):r>=s.length?(a=new im,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function YM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new me};break;case"SpotLight":e={position:new Y,direction:new Y,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function ZM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jM=0;function JM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function KM(i){let t=new YM,e=ZM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Y,s=new We,a=new We;function o(c){let h=0,f=0,u=0,m=0,g=0,x=0,d=0,p=0,M=0,C=0,E=0,D=0,T=0,y=0,w=0,B=0;c.sort(JM);for(let k=0,W=c.length;k<W;k++){let U=c[k],X=U.color,K=U.intensity,et=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Rr?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=X.r*K,f+=X.g*K,u+=X.b*K;else if(U.isSunLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ut=e.get(U);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=ut,n.sunShadowMap[g]=q;let wt=Q.getViewportCount();for(let Nt=0;Nt<wt;Nt++)n.sunShadowMatrix[x+Nt]=Q.getMatrix(Nt),n.sunShadowCascade[x+Nt]=Q._cascadeData[Nt];x+=wt,g++}n.sun[m]=ot,m++}else if(U.isDirectionalLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ut=e.get(U);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize=Q.mapSize,n.directionalShadow[d]=ut,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=U.shadow.matrix,D++}n.directional[d]=ot,d++}else if(U.isSpotLight){let ot=t.get(U);ot.position.setFromMatrixPosition(U.matrixWorld),ot.color.copy(X).multiplyScalar(K),ot.distance=et,ot.coneCos=Math.cos(U.angle),ot.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ot.decay=U.decay,n.spot[M]=ot;let Q=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,Q.updateMatrices(U),U.castShadow&&B++),n.spotLightMatrix[M]=Q.matrix,U.castShadow){let ut=e.get(U);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize=Q.mapSize,n.spotShadow[M]=ut,n.spotShadowMap[M]=q,y++}M++}else if(U.isRectAreaLight){let ot=t.get(U);ot.color.copy(X).multiplyScalar(K),ot.halfWidth.set(U.width*.5,0,0),ot.halfHeight.set(0,U.height*.5,0),n.rectArea[C]=ot,C++}else if(U.isPointLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),ot.distance=U.distance,ot.decay=U.decay,U.castShadow){let Q=U.shadow,ut=e.get(U);ut.shadowIntensity=Q.intensity,ut.shadowBias=Q.bias,ut.shadowNormalBias=Q.normalBias,ut.shadowRadius=Q.radius,ut.shadowMapSize=Q.mapSize,ut.shadowCameraNear=Q.camera.near,ut.shadowCameraFar=Q.camera.far,n.pointShadow[p]=ut,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=U.shadow.matrix,T++}n.point[p]=ot,p++}else if(U.isHemisphereLight){let ot=t.get(U);ot.skyColor.copy(U.color).multiplyScalar(K),ot.groundColor.copy(U.groundColor).multiplyScalar(K),n.hemi[E]=ot,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==m||I.directionalLength!==d||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==C||I.hemiLength!==E||I.numSunShadows!==g||I.numDirectionalShadows!==D||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=d,n.spot.length=M,n.rectArea.length=C,n.point.length=p,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-B,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=B,I.sunLength=m,I.directionalLength=d,I.pointLength=p,I.spotLength=M,I.rectAreaLength=C,I.hemiLength=E,I.numSunShadows=g,I.numDirectionalShadows=D,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=w,n.version=jM++)}function l(c,h){let f=0,u=0,m=0,g=0,x=0,d=0,p=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let E=c[M];if(E.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(p),f++}else if(E.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(p),u++}else if(E.isSpotLight){let D=n.spot[g];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(p),g++}else if(E.isRectAreaLight){let D=n.rectArea[x];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let D=n.point[m];D.position.setFromMatrixPosition(E.matrixWorld),D.position.applyMatrix4(p),m++}else if(E.isHemisphereLight){let D=n.hemi[d];D.direction.setFromMatrixPosition(E.matrixWorld),D.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function rm(i){let t=new KM(i),e=[],n=[],r=[];function s(f){h.camera=f,e.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function QM(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new rm(i),t.set(r,[o])):s>=a.length?(o=new rm(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nS=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],iS=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],sm=new We,Ya=new Y,zu=new Y;function rS(i,t,e){let n=new yr,r=new te,s=new te,a=new Xe,o=new vl,l=new xl,c={},h=e.maxTextureSize,f={[Fi]:Tn,[Tn]:Fi,[di]:di},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:tS,fragmentShader:eS}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new bn;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wn(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let p=this.type;this.render=function(T,y,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Kd&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let B=i.getRenderTarget(),I=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),W=i.state;W.setBlending($r),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let U=p!==this.type;U&&y.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=T.length;X<K;X++){let et=T[X],q=et.shadow;if(q===void 0){ne("WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ot=q.getFrameExtents();r.multiply(ot),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ot.x),r.x=s.x*ot.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ot.y),r.y=s.y*ot.y,q.mapSize.y=s.y));let Q=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Q,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Bs){if(et.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ri(r.x,r.y,{format:Rr,type:wi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),q.map.texture.name=et.name+".shadowMap",q.map.depthTexture=new rr(r.x,r.y,pi),q.map.depthTexture.name=et.name+".shadowMapDepth",q.map.depthTexture.format=Ni,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=en,q.map.depthTexture.magFilter=en}else et.isPointLight?(q.map=new ja(r.x),q.map.depthTexture=new Ca(r.x,bi)):(q.map=new ri(r.x,r.y),q.map.depthTexture=new rr(r.x,r.y,bi)),q.map.depthTexture.name=et.name+".shadowMap",q.map.depthTexture.format=Ni,this.type===qr?(q.map.depthTexture.compareFunction=Q?Su:Mu,q.map.depthTexture.minFilter=Fn,q.map.depthTexture.magFilter=Fn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=en,q.map.depthTexture.magFilter=en);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let ut=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();et.isPointLight!==!0&&q.updateMatrices(et,w);let wt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let Nt=0;Nt<ut;Nt++){let Qt=q.getCamera(Nt);if(et.isPointLight){let nt=q.camera,xt=q.matrix,Ut=et.distance||nt.far;Ut!==nt.far&&(nt.far=Ut,nt.updateProjectionMatrix()),Ya.setFromMatrixPosition(et.matrixWorld),nt.position.copy(Ya),zu.copy(nt.position),zu.add(nS[Nt]),nt.up.copy(iS[Nt]),nt.lookAt(zu),nt.updateMatrixWorld(),xt.makeTranslation(-Ya.x,-Ya.y,-Ya.z),sm.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(sm,nt.coordinateSystem,nt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Nt),i.clear();else{Nt===0&&(i.setRenderTarget(q.map),i.clear());let nt=q.getViewport(Nt);a.set(s.x*nt.x,s.y*nt.y,s.x*nt.z,s.y*nt.w),W.viewport(a)}n=q.getFrustum(Nt),E(y,w,Qt,et,wt,this.type)}q.isPointLightShadow!==!0&&this.type===Bs&&M(q,w),q.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(B,I,k)};function M(T,y){let w=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new ri(r.x,r.y,{format:Rr,type:wi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,w,u,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,w,m,x,null)}function C(T,y,w,B){let I=null,k=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)I=k;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let W=I.uuid,U=y.uuid,X=c[W];X===void 0&&(X={},c[W]=X);let K=X[U];K===void 0&&(K=I.clone(),X[U]=K,y.addEventListener("dispose",D)),I=K}if(I.visible=y.visible,I.wireframe=y.wireframe,B===Bs?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:f[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=i.properties.get(I);W.light=w}return I}function E(T,y,w,B,I,k){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===Bs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let X=t.update(T),K=T.material;if(Array.isArray(K)){let et=X.groups;for(let q=0,ot=et.length;q<ot;q++){let Q=et[q],ut=K[Q.materialIndex];if(ut&&ut.visible){let wt=C(T,ut,B,k);T.onBeforeShadow(i,T,y,w,X,wt,Q),i.renderBufferDirect(w,null,X,wt,T,Q),T.onAfterShadow(i,T,y,w,X,wt,Q)}}}else if(K.visible){let et=C(T,K,B,k);T.onBeforeShadow(i,T,y,w,X,et,null),i.renderBufferDirect(w,null,X,et,T,null),T.onAfterShadow(i,T,y,w,X,et,null)}}let U=T.children;for(let X=0,K=U.length;X<K;X++)E(U[X],y,w,B,I,k)}function D(T){T.target.removeEventListener("dispose",D);for(let w in c){let B=c[w],I=T.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function sS(i,t){function e(){let N=!1,at=new Xe,mt=null,yt=new Xe(0,0,0,0);return{setMask:function(It){mt!==It&&!N&&(i.colorMask(It,It,It,It),mt=It)},setLocked:function(It){N=It},setClear:function(It,Lt,ee,pt,le){le===!0&&(It*=pt,Lt*=pt,ee*=pt),at.set(It,Lt,ee,pt),yt.equals(at)===!1&&(i.clearColor(It,Lt,ee,pt),yt.copy(at))},reset:function(){N=!1,mt=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,mt=null,yt=null,It=null;return{setReversed:function(Lt){if(at!==Lt){let ee=t.get("EXT_clip_control");Lt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),at=Lt;let pt=It;It=null,this.setClear(pt)}},getReversed:function(){return at},setTest:function(Lt){Lt?Ct(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Lt){mt!==Lt&&!N&&(i.depthMask(Lt),mt=Lt)},setFunc:function(Lt){if(at&&(Lt=Dp[Lt]),yt!==Lt){switch(Lt){case Qo:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,at&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){N=!1,mt=null,yt=null,It=null,at=!1}}}function r(){let N=!1,at=null,mt=null,yt=null,It=null,Lt=null,ee=null,pt=null,le=null;return{setTest:function(Xt){N||(Xt?Ct(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Xt){at!==Xt&&!N&&(i.stencilMask(Xt),at=Xt)},setFunc:function(Xt,Dt,fe){(mt!==Xt||yt!==Dt||It!==fe)&&(i.stencilFunc(Xt,Dt,fe),mt=Xt,yt=Dt,It=fe)},setOp:function(Xt,Dt,fe){(Lt!==Xt||ee!==Dt||pt!==fe)&&(i.stencilOp(Xt,Dt,fe),Lt=Xt,ee=Dt,pt=fe)},setLocked:function(Xt){N=Xt},setClear:function(Xt){le!==Xt&&(i.clearStencil(Xt),le=Xt)},reset:function(){N=!1,at=null,mt=null,yt=null,It=null,Lt=null,ee=null,pt=null,le=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],x=null,d=!1,p=null,M=null,C=null,E=null,D=null,T=null,y=null,w=new me(0,0,0),B=0,I=!1,k=null,W=null,U=null,X=null,K=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ot=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=ot>=2);let ut=null,wt={},Nt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),nt=new Xe().fromArray(Nt),xt=new Xe().fromArray(Qt);function Ut(N,at,mt,yt){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(N,Lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<mt;ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(at+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let qt={};qt[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(i.DEPTH_TEST),a.setFunc(Es),ye(!1),Zn(Qh),Ct(i.CULL_FACE),qe($r);function Ct(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ie(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Oe(N,at){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===at&&u[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),u[i.DRAW_FRAMEBUFFER]=at,u[i.READ_FRAMEBUFFER]=at,!0):u[N]===at?!1:(i.bindFramebuffer(N,at),u[N]=at,!0)}function jt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function xe(N,at){let mt=g,yt=!1;if(N){mt=m.get(at),mt===void 0&&(mt=[],m.set(at,mt));let It=N.textures;if(mt.length!==It.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ee=It.length;Lt<ee;Lt++)mt[Lt]=i.COLOR_ATTACHMENT0+Lt;mt.length=It.length,yt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(mt)}function we(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let he={[Yr]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};he[np]=i.MIN,he[ip]=i.MAX;let Qe={[rp]:i.ZERO,[sp]:i.ONE,[ap]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[ru]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(N,at,mt,yt,It,Lt,ee,pt,le,Xt){if(N===$r){d===!0&&(ie(i.BLEND),d=!1);return}if(d===!1&&(Ct(i.BLEND),d=!0),N!==Qd){if(N!==p||Xt!==I){if((M!==Yr||D!==Yr)&&(i.blendEquation(i.FUNC_ADD),M=Yr,D=Yr),Xt)switch(N){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tu:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",N);break}else switch(N){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",N);break}C=null,E=null,T=null,y=null,w.set(0,0,0),B=0,p=N,I=Xt}return}It=It||at,Lt=Lt||mt,ee=ee||yt,(at!==M||It!==D)&&(i.blendEquationSeparate(he[at],he[It]),M=at,D=It),(mt!==C||yt!==E||Lt!==T||ee!==y)&&(i.blendFuncSeparate(Qe[mt],Qe[yt],Qe[Lt],Qe[ee]),C=mt,E=yt,T=Lt,y=ee),(pt.equals(w)===!1||le!==B)&&(i.blendColor(pt.r,pt.g,pt.b,le),w.copy(pt),B=le),p=N,I=!1}function Bn(N,at){N.side===di?ie(i.CULL_FACE):Ct(i.CULL_FACE);let mt=N.side===Tn;at&&(mt=!mt),ye(mt),N.blending===zs&&N.transparent===!1?qe($r):qe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let yt=N.stencilWrite;o.setTest(yt),yt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),In(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){k!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),k=N)}function Zn(N){N!==jd?(Ct(i.CULL_FACE),N!==W&&(N===Qh?i.cullFace(i.BACK):N===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),W=N}function Ze(N){N!==U&&(q&&i.lineWidth(N),U=N)}function In(N,at,mt){N?(Ct(i.POLYGON_OFFSET_FILL),(X!==at||K!==mt)&&(X=at,K=mt,a.getReversed()&&(at=-at,mt=-mt),i.polygonOffset(at,mt))):ie(i.POLYGON_OFFSET_FILL)}function Dn(N){N?Ct(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function zn(N){N===void 0&&(N=i.TEXTURE0+et-1),ut!==N&&(i.activeTexture(N),ut=N)}function V(N,at,mt){mt===void 0&&(ut===null?mt=i.TEXTURE0+et-1:mt=ut);let yt=wt[mt];yt===void 0&&(yt={type:void 0,texture:void 0},wt[mt]=yt),(yt.type!==N||yt.texture!==at)&&(ut!==mt&&(i.activeTexture(mt),ut=mt),i.bindTexture(N,at||qt[N]),yt.type=N,yt.texture=at)}function kn(){let N=wt[ut];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function $(){try{i.texImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function gt(){try{i.texImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function it(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function bt(N,at){f[N]!==at&&(i.pixelStorei(N,at),f[N]=at)}function ft(N){nt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),nt.copy(N))}function ct(N){xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function rt(N,at){let mt=c.get(at);mt===void 0&&(mt=new WeakMap,c.set(at,mt));let yt=mt.get(N);yt===void 0&&(yt=i.getUniformBlockIndex(at,N.name),i.uniformBlockBinding(at,yt,yt),mt.set(N,yt))}function At(N,at,mt){let It=c.get(at).get(N);l[It]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,mt),l[It]=mt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ut=null,wt={},u={},l={},m=new WeakMap,g=[],x=null,d=!1,p=null,M=null,C=null,E=null,D=null,T=null,y=null,w=new me(0,0,0),B=0,I=!1,k=null,W=null,U=null,X=null,K=null,nt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Ct,disable:ie,bindFramebuffer:Oe,getBoundFramebuffer:jt,drawBuffers:xe,useProgram:we,setBlending:qe,setMaterial:Bn,setFlipSided:ye,setCullFace:Zn,setLineWidth:Ze,setPolygonOffset:In,setScissorTest:Dn,activeTexture:zn,bindTexture:V,unbindTexture:kn,compressedTexImage2D:De,compressedTexImage3D:Ue,texImage2D:$,texImage3D:gt,pixelStorei:bt,getParameter:it,updateUBOMapping:rt,uniformBlockBinding:At,texStorage2D:R,texStorage3D:S,texSubImage2D:Tt,texSubImage3D:Ve,compressedTexSubImage2D:Jt,compressedTexSubImage3D:re,scissor:ft,viewport:ct,reset:kt}}function aS(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return d?new OffscreenCanvas(R,S):Ma("canvas")}function M(R,S,$){let gt=1,it=re(R);if((it.width>$||it.height>$)&&(gt=$/Math.max(it.width,it.height)),gt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let bt=Math.floor(gt*it.width),ft=Math.floor(gt*it.height);u===void 0&&(u=p(bt,ft));let ct=S?p(bt,ft):u;return ct.width=bt,ct.height=ft,ct.getContext("2d").drawImage(R,0,0,bt,ft),ne("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+bt+"x"+ft+")."),ct}else return"data"in R&&ne("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function C(R){return R.type===pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function E(R){i.generateMipmap(R)}function D(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,S,$,gt,it,bt=!1){if(R!==null){if(i[R]!==void 0)return i[R];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;gt&&(ft=t.get("EXT_texture_norm16"),ft||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=S;if(S===i.RED&&($===i.FLOAT&&(ct=i.R32F),$===i.HALF_FLOAT&&(ct=i.R16F),$===i.UNSIGNED_BYTE&&(ct=i.R8),$===i.UNSIGNED_SHORT&&ft&&(ct=ft.R16_EXT),$===i.SHORT&&ft&&(ct=ft.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ct=i.R8UI),$===i.UNSIGNED_SHORT&&(ct=i.R16UI),$===i.UNSIGNED_INT&&(ct=i.R32UI),$===i.BYTE&&(ct=i.R8I),$===i.SHORT&&(ct=i.R16I),$===i.INT&&(ct=i.R32I)),S===i.RG&&($===i.FLOAT&&(ct=i.RG32F),$===i.HALF_FLOAT&&(ct=i.RG16F),$===i.UNSIGNED_BYTE&&(ct=i.RG8),$===i.UNSIGNED_SHORT&&ft&&(ct=ft.RG16_EXT),$===i.SHORT&&ft&&(ct=ft.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ct=i.RG8UI),$===i.UNSIGNED_SHORT&&(ct=i.RG16UI),$===i.UNSIGNED_INT&&(ct=i.RG32UI),$===i.BYTE&&(ct=i.RG8I),$===i.SHORT&&(ct=i.RG16I),$===i.INT&&(ct=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),$===i.UNSIGNED_INT&&(ct=i.RGB32UI),$===i.BYTE&&(ct=i.RGB8I),$===i.SHORT&&(ct=i.RGB16I),$===i.INT&&(ct=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),$===i.UNSIGNED_INT&&(ct=i.RGBA32UI),$===i.BYTE&&(ct=i.RGBA8I),$===i.SHORT&&(ct=i.RGBA16I),$===i.INT&&(ct=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&ft&&(ct=ft.RGB16_EXT),$===i.SHORT&&ft&&(ct=ft.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),S===i.RGBA){let rt=bt?ya:Me.getTransfer(it);$===i.FLOAT&&(ct=i.RGBA32F),$===i.HALF_FLOAT&&(ct=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ct=rt===Ie?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&ft&&(ct=ft.RGBA16_EXT),$===i.SHORT&&ft&&(ct=ft.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(R,S){let $;return R?S===null||S===bi||S===jr?$=i.DEPTH24_STENCIL8:S===pi?$=i.DEPTH32F_STENCIL8:S===ks&&($=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bi||S===jr?$=i.DEPTH_COMPONENT24:S===pi?$=i.DEPTH_COMPONENT32F:S===ks&&($=i.DEPTH_COMPONENT16),$}function w(R,S){return C(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function B(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),x.register(R,S,S)}function I(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function k(R){U(R.target)}function W(R){X(R.target)}function U(R){R.removeEventListener("dispose",k),I(R),et(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function X(R){R.removeEventListener("dispose",W),I(R),ot(R)}function K(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?X(S):U(S))}g.clear(),f.clear()}function et(R){let S=n.get(R);if(S.__webglInit===void 0)return;let $=R.source,gt=m.get($);if(gt){let it=gt[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&q(R),Object.keys(gt).length===0&&m.delete($)}n.remove(R)}function q(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let $=R.source,gt=m.get($);delete gt[S.__cacheKey],a.memory.textures--}function ot(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&U($),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let bt=0;bt<S.__webglFramebuffer[it].length;bt++)i.deleteFramebuffer(S.__webglFramebuffer[it][bt]);else i.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)i.deleteFramebuffer(S.__webglFramebuffer[it]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let gt=R.textures;for(let it=0,bt=gt.length;it<bt;it++){let ft=n.get(gt[it]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(gt[it])}n.remove(R)}let Q=0;function ut(){Q=0}function wt(){return Q}function Nt(R){Q=R}function Qt(){let R=Q;return R>=r.maxTextures&&ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,R}function nt(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function xt(R,S){let $=n.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let gt=R.image;if(gt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{qe($,R,S);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function Ut(R,S){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){qe($,R,S);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function qt(R,S){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){qe($,R,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function Ct(R,S){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Bn($,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let ie={[al]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},Oe={[en]:i.NEAREST,[Nl]:i.NEAREST_MIPMAP_NEAREST,[du]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[xp]:i.LINEAR_MIPMAP_NEAREST,[Zr]:i.LINEAR_MIPMAP_LINEAR},jt={[bp]:i.NEVER,[bu]:i.ALWAYS,[wp]:i.LESS,[Mu]:i.LEQUAL,[Tp]:i.EQUAL,[Su]:i.GEQUAL,[Ap]:i.GREATER,[Ep]:i.NOTEQUAL};function xe(R,S){let $=S.magFilter,gt=S.minFilter;if(S.type===pi&&S.format!==Ni&&S.format!==Bi&&t.has("OES_texture_float_linear")===!1&&(($!==en||gt!==en&&gt!==Nl)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=en,gt=gt!==en&&gt!==Fn&&S.mipmaps.length>0?Nl:en),i.texParameteri(R,i.TEXTURE_WRAP_S,ie[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ie[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ie[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Oe[$]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Oe[gt]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==du&&S.minFilter!==Zr||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function we(R,S){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",k),B(S));let gt=S.source,it=m.get(gt);it===void 0&&(it={},m.set(gt,it));let bt=nt(S);if(bt!==R.__cacheKey){it[bt]===void 0&&(it[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),it[bt].usedTimes++;let ft=it[R.__cacheKey];ft!==void 0&&(it[R.__cacheKey].usedTimes--,ft.usedTimes===0&&q(S)),R.__cacheKey=bt,R.__webglTexture=it[bt].texture}return $}function he(R,S,$){return Math.floor(Math.floor(R/$)/S)}function Qe(R,S,$,gt){let bt=R.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,gt,S.data);else{bt.sort((kt,N)=>kt.start-N.start);let ft=0;for(let kt=1;kt<bt.length;kt++){let N=bt[ft],at=bt[kt],mt=N.start+N.count,yt=he(at.start,S.width,4),It=he(N.start,S.width,4);at.start<=mt+1&&yt===It&&he(at.start+at.count-1,S.width,4)===yt?N.count=Math.max(N.count,at.start+at.count-N.start):(++ft,bt[ft]=at)}bt.length=ft+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let kt=0,N=bt.length;kt<N;kt++){let at=bt[kt],mt=Math.floor(at.start/4),yt=Math.ceil(at.count/4),It=mt%S.width,Lt=Math.floor(mt/S.width),ee=yt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,ee,pt,$,gt,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function qe(R,S,$){let gt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(gt=i.TEXTURE_3D);let it=we(R,S),bt=S.source;e.bindTexture(gt,R.__webglTexture,i.TEXTURE0+$);let ft=n.get(bt);if(bt.version!==ft.__version||it===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pt=Me.getPrimaries(Me.workingColorSpace),le=S.colorSpace===ar?null:Me.getPrimaries(S.colorSpace),Xt=S.colorSpace===ar||pt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let rt=M(S.image,!1,r.maxTextureSize);rt=Jt(S,rt);let At=s.convert(S.format,S.colorSpace),kt=s.convert(S.type),N=T(S.internalFormat,At,kt,S.normalized,S.colorSpace,S.isVideoTexture);xe(gt,S);let at,mt=S.mipmaps,yt=S.isVideoTexture!==!0,It=ft.__version===void 0||it===!0,Lt=bt.dataReady,ee=w(S,rt);if(S.isDepthTexture)N=y(S.format===Bi,S.type),It&&(yt?e.texStorage2D(i.TEXTURE_2D,1,N,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,N,rt.width,rt.height,0,At,kt,null));else if(S.isDataTexture)if(mt.length>0){yt&&It&&e.texStorage2D(i.TEXTURE_2D,ee,N,mt[0].width,mt[0].height);for(let pt=0,le=mt.length;pt<le;pt++)at=mt[pt],yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,at.width,at.height,At,kt,at.data):e.texImage2D(i.TEXTURE_2D,pt,N,at.width,at.height,0,At,kt,at.data);S.generateMipmaps=!1}else yt?(It&&e.texStorage2D(i.TEXTURE_2D,ee,N,rt.width,rt.height),Lt&&Qe(S,rt,At,kt)):e.texImage2D(i.TEXTURE_2D,0,N,rt.width,rt.height,0,At,kt,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){yt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,N,mt[0].width,mt[0].height,rt.depth);for(let pt=0,le=mt.length;pt<le;pt++)if(at=mt[pt],S.format!==Ti)if(At!==null)if(yt){if(Lt)if(S.layerUpdates.size>0){let Xt=Du(at.width,at.height,S.format,S.type);for(let Dt of S.layerUpdates){let fe=at.data.subarray(Dt*Xt/at.data.BYTES_PER_ELEMENT,(Dt+1)*Xt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Dt,at.width,at.height,1,At,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,at.width,at.height,rt.depth,At,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,N,at.width,at.height,rt.depth,0,at.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,at.width,at.height,rt.depth,At,kt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,N,at.width,at.height,rt.depth,0,At,kt,at.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{yt&&It&&e.texStorage2D(i.TEXTURE_2D,ee,N,mt[0].width,mt[0].height);for(let pt=0,le=mt.length;pt<le;pt++)at=mt[pt],S.format!==Ti?At!==null?yt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,at.width,at.height,At,at.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,N,at.width,at.height,0,at.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,at.width,at.height,At,kt,at.data):e.texImage2D(i.TEXTURE_2D,pt,N,at.width,at.height,0,At,kt,at.data)}else if(S.isDataArrayTexture)if(yt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,N,rt.width,rt.height,rt.depth),Lt)if(S.layerUpdates.size>0){let pt=Du(rt.width,rt.height,S.format,S.type);for(let le of S.layerUpdates){let Xt=rt.data.subarray(le*pt/rt.data.BYTES_PER_ELEMENT,(le+1)*pt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,rt.width,rt.height,1,At,kt,Xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,At,kt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,rt.width,rt.height,rt.depth,0,At,kt,rt.data);else if(S.isData3DTexture)yt?(It&&e.texStorage3D(i.TEXTURE_3D,ee,N,rt.width,rt.height,rt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,At,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,N,rt.width,rt.height,rt.depth,0,At,kt,rt.data);else if(S.isFramebufferTexture){if(It)if(yt)e.texStorage2D(i.TEXTURE_2D,ee,N,rt.width,rt.height);else{let pt=rt.width,le=rt.height;for(let Xt=0;Xt<ee;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,N,pt,le,0,At,kt,null),pt>>=1,le>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==pt){pt.appendChild(rt),f.add(S),pt.onpaint=fe=>{let $e=fe.changedElements;for(let An of f)$e.includes(An.image)&&(An.needsUpdate=!0)},pt.requestPaint();return}let le;try{le=pt.getElementImageDefaultSize(rt)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;pt.requestPaint();return}let Xt=Math.ceil(le.width),Dt=Math.ceil(le.height);if(Xt===0||Dt===0)return;(It||R.__width!==Xt||R.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Xt,R.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Xt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(yt&&It){let pt=re(mt[0]);e.texStorage2D(i.TEXTURE_2D,ee,N,pt.width,pt.height)}for(let pt=0,le=mt.length;pt<le;pt++)at=mt[pt],yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,At,kt,at):e.texImage2D(i.TEXTURE_2D,pt,N,At,kt,at);S.generateMipmaps=!1}else if(yt){if(It){let pt=re(rt);e.texStorage2D(i.TEXTURE_2D,ee,N,pt.width,pt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,kt,rt)}else e.texImage2D(i.TEXTURE_2D,0,N,At,kt,rt);C(S)&&S.mipmapsAutoUpdate===!0&&E(gt),ft.__version=bt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Bn(R,S,$){if(S.image.length!==6)return;let gt=we(R,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let bt=n.get(it);if(it.version!==bt.__version||gt===!0){e.activeTexture(i.TEXTURE0+$);let ft=Me.getPrimaries(Me.workingColorSpace),ct=S.colorSpace===ar?null:Me.getPrimaries(S.colorSpace),rt=S.colorSpace===ar||ft===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let At=S.isCompressedTexture||S.image[0].isCompressedTexture,kt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Dt=0;Dt<6;Dt++)!At&&!kt?N[Dt]=M(S.image[Dt],!0,r.maxCubemapSize):N[Dt]=kt?S.image[Dt].image:S.image[Dt],N[Dt]=Jt(S,N[Dt]);let at=N[0],mt=s.convert(S.format,S.colorSpace),yt=s.convert(S.type),It=T(S.internalFormat,mt,yt,S.normalized,S.colorSpace),Lt=S.isVideoTexture!==!0,ee=bt.__version===void 0||gt===!0,pt=it.dataReady,le=w(S,at);xe(i.TEXTURE_CUBE_MAP,S);let Xt;if(S.isDepthTexture){if(It=y(S.format===Bi,S.type),ee)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,at.width,at.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,at.width,at.height,0,mt,yt,null)}else if(At){Lt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,It,at.width,at.height);for(let Dt=0;Dt<6;Dt++){Xt=N[Dt].mipmaps;for(let fe=0;fe<Xt.length;fe++){let $e=Xt[fe];S.format!==Ti?mt!==null?Lt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,$e.width,$e.height,mt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,It,$e.width,$e.height,0,$e.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,0,0,$e.width,$e.height,mt,yt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe,It,$e.width,$e.height,0,mt,yt,$e.data)}}}else{if(Xt=S.mipmaps,Lt&&ee){Xt.length>0&&le++;let Dt=re(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,It,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(kt){Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,N[Dt].width,N[Dt].height,mt,yt,N[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,N[Dt].width,N[Dt].height,0,mt,yt,N[Dt].data);for(let fe=0;fe<Xt.length;fe++){let An=Xt[fe].image[Dt].image;Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,An.width,An.height,mt,yt,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,It,An.width,An.height,0,mt,yt,An.data)}}else{Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,mt,yt,N[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,mt,yt,N[Dt]);for(let fe=0;fe<Xt.length;fe++){let $e=Xt[fe];Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,0,0,mt,yt,$e.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,fe+1,It,mt,yt,$e.image[Dt])}}}C(S)&&S.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),bt.__version=it.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ye(R,S,$,gt,it,bt){let ft=s.convert($.format,$.colorSpace),ct=s.convert($.type),rt=T($.internalFormat,ft,ct,$.normalized,$.colorSpace),At=n.get(S),kt=n.get($);if(kt.__renderTarget=S,!At.__hasExternalTextures){let N=Math.max(1,S.width>>bt),at=Math.max(1,S.height>>bt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,bt,rt,N,at,S.depth,0,ft,ct,null):e.texImage2D(it,bt,rt,N,at,0,ft,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,it,kt.__webglTexture,0,Ue(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,it,kt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(R,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let gt=S.depthTexture,it=gt&&gt.isDepthTexture?gt.type:null,bt=y(S.stencilBuffer,it),ft=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),bt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,R)}else{let gt=S.textures;for(let it=0;it<gt.length;it++){let bt=gt[it],ft=s.convert(bt.format,bt.colorSpace),ct=s.convert(bt.type),rt=T(bt.internalFormat,ft,ct,bt.normalized,bt.colorSpace);Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),rt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(R,S,$){let gt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(S.depthTexture);it.__renderTarget=S;let bt=gt?S.depthTexture.image[0]:S.depthTexture.image;(!it.__webglTexture||bt.width!==S.width||bt.height!==S.height)&&(bt.width=S.width,bt.height=S.height,S.depthTexture.needsUpdate=!0),gt?Ct(S.depthTexture,0):xt(S.depthTexture,0);let ft=it.__webglTexture,ct=Ue(S),rt=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,At=S.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ni)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,rt,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,At,rt,ft,0);else if(S.depthTexture.format===Bi)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,rt,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,At,rt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(R){let S=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let gt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),gt){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,gt.removeEventListener("dispose",it)};gt.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=gt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let gt=0;gt<6;gt++)Ze(S.__webglFramebuffer[gt],R,gt);else R.texture.mipmaps.length>0?Ze(S.__webglFramebuffer[0],R,0):Ze(S.__webglFramebuffer,R,0);else if($){S.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[gt]),S.__webglDepthbuffer[gt]===void 0)S.__webglDepthbuffer[gt]=i.createRenderbuffer(),Zn(S.__webglDepthbuffer[gt],R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,bt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Zn(S.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(R,S,$){let gt=n.get(R);S!==void 0&&ye(gt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&In(R)}function zn(R){let S=R.texture,$=n.get(R),gt=n.get(S);R.addEventListener("dispose",W),B(R);let it=R.textures,bt=R.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=S.version,a.memory.textures++),bt){$.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps.length>0){$.__webglFramebuffer[ct]=[];for(let rt=0;rt<S.mipmaps.length;rt++)$.__webglFramebuffer[ct][rt]=i.createFramebuffer()}else $.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)$.__webglFramebuffer[ct]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ft)for(let ct=0,rt=it.length;ct<rt;ct++){let At=n.get(it[ct]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Tt(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){let rt=it[ct];$.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ct]);let At=s.convert(rt.format,rt.colorSpace),kt=s.convert(rt.type),N=T(rt.internalFormat,At,kt,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),at=Ue(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,$.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),xe(i.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)ye($.__webglFramebuffer[ct][rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,rt);else ye($.__webglFramebuffer[ct],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);C(S)?E(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let ct=0,rt=it.length;ct<rt;ct++){let At=it[ct],kt=n.get(At),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,kt.__webglTexture),xe(N,At),ye($.__webglFramebuffer,R,At,i.COLOR_ATTACHMENT0+ct,N,0),C(At)&&E(N)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,gt.__webglTexture),xe(ct,S),S.mipmaps.length>0)for(let rt=0;rt<S.mipmaps.length;rt++)ye($.__webglFramebuffer[rt],R,S,i.COLOR_ATTACHMENT0,ct,rt);else ye($.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ct,0);C(S)?E(ct):S.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&In(R)}function V(R){let S=R.textures;for(let $=0,gt=S.length;$<gt;$++){let it=S[$];if(C(it)&&it.mipmapsAutoUpdate===!0){let bt=D(R),ft=n.get(it).__webglTexture;e.bindTexture(bt,ft),E(bt),e.unbindTexture()}}}let kn=[];function De(R){if(R.samples>0){if(Tt(R)===!1){let S=R.textures,$=R.width,gt=R.height,it=i.COLOR_BUFFER_BIT,bt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(R),ct=S.length>1;if(ct)for(let At=0;At<S.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let At=0;At<S.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[At]);let kt=n.get(S[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,$,gt,0,0,$,gt,it,i.NEAREST),l===!0&&(kn.length=0,kn.push(i.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&kn.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let At=0;At<S.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,ft.__webglColorRenderbuffer[At]);let kt=n.get(S[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ue(R){return Math.min(r.maxSamples,R.samples)}function Tt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Jt(R,S){let $=R.colorSpace,gt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==xa&&$!==ar&&(Me.getTransfer($)===Ie?(gt!==Ti||it!==qn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",$)),S}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=ut,this.getTextureUnits=wt,this.setTextureUnits=Nt,this.setTexture2D=xt,this.setTexture2DArray=Ut,this.setTexture3D=qt,this.setTextureCube=Ct,this.rebindTextures=Dn,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Tt,this.dispose=K}function oS(i,t){function e(n,r=ar){let s,a=Me.getTransfer(r);if(n===qn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===xu)return i.RGB;if(n===Ti)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===Rr)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===Va||n===Ga||n===Ha||n===Wa)if(a===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===$l||n===Yl||n===Zl||n===Xa||n===jl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xl||n===ql)return a===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$l)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return s.COMPRESSED_R11_EAC;if(n===Zl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return s.COMPRESSED_RG11_EAC;if(n===jl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jl||n===Kl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===hc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Jl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===uc)return a===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===qa||n===gc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===pc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fi({vertexShader:lS,fragmentShader:cS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wn(new Sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends Si{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,g=null,x=typeof XRWebGLBinding<"u",d=new $u,p={},M=e.getContextAttributes(),C=null,E=null,D=[],T=[],y=new te,w=null,B=null,I=new Un;I.viewport=new Xe;let k=new Un;k.viewport=new Xe;let W=[I,k],U=new Dl,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let xt=D[nt];return xt===void 0&&(xt=new Ls,D[nt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(nt){let xt=D[nt];return xt===void 0&&(xt=new Ls,D[nt]=xt),xt.getGripSpace()},this.getHand=function(nt){let xt=D[nt];return xt===void 0&&(xt=new Ls,D[nt]=xt),xt.getHandSpace()};function et(nt){let xt=T.indexOf(nt.inputSource);if(xt===-1)return;let Ut=D[xt];Ut!==void 0&&(Ut.update(nt.inputSource,nt.frame,c||a),Ut.dispatchEvent({type:nt.type,data:nt.inputSource}))}function q(){r.removeEventListener("select",et),r.removeEventListener("selectstart",et),r.removeEventListener("selectend",et),r.removeEventListener("squeeze",et),r.removeEventListener("squeezestart",et),r.removeEventListener("squeezeend",et),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ot);for(let nt=0;nt<D.length;nt++){let xt=T[nt];xt!==null&&(T[nt]=null,D[nt].disconnect(xt))}X=null,K=null,d.reset();for(let nt in p)delete p[nt];if(t.setRenderTarget(C),m=null,u=null,f=null,r=null,E=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),B!==null){let nt=B.camera;nt.fov=B.fov,nt.zoom=B.zoom,nt.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(nt){if(r=nt,r!==null){if(C=t.getRenderTarget(),r.addEventListener("select",et),r.addEventListener("selectstart",et),r.addEventListener("selectend",et),r.addEventListener("squeeze",et),r.addEventListener("squeezestart",et),r.addEventListener("squeezeend",et),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,qt=null,Ct=null;M.depth&&(Ct=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=M.stencil?Bi:Ni,qt=M.stencil?jr:bi);let ie={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(ie),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new ri(u.textureWidth,u.textureHeight,{format:Ti,type:qn,depthTexture:new rr(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,Ut),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new ri(m.framebufferWidth,m.framebufferHeight,{format:Ti,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Qt.setContext(r),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ot(nt){for(let xt=0;xt<nt.removed.length;xt++){let Ut=nt.removed[xt],qt=T.indexOf(Ut);qt>=0&&(T[qt]=null,D[qt].disconnect(Ut))}for(let xt=0;xt<nt.added.length;xt++){let Ut=nt.added[xt],qt=T.indexOf(Ut);if(qt===-1){for(let ie=0;ie<D.length;ie++)if(ie>=T.length){T.push(Ut),qt=ie;break}else if(T[ie]===null){T[ie]=Ut,qt=ie;break}if(qt===-1)break}let Ct=D[qt];Ct&&Ct.connect(Ut)}}function Q(nt,xt){xt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(xt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(r===null)return;let xt=nt.near,Ut=nt.far;d.texture!==null&&(d.depthNear>0&&(xt=d.depthNear),d.depthFar>0&&(Ut=d.depthFar)),U.near=k.near=I.near=xt,U.far=k.far=I.far=Ut,(X!==U.near||K!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,K=U.far),U.layers.mask=nt.layers.mask|6,I.layers.mask=U.layers.mask&-5,k.layers.mask=U.layers.mask&-3;let qt=nt.parent,Ct=U.cameras;Q(U,qt);for(let ie=0;ie<Ct.length;ie++)Q(Ct[ie],qt);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&nt.isPerspectiveCamera&&(B={camera:nt,fov:nt.fov,zoom:nt.zoom}),ut(nt,U,qt)};function ut(nt,xt,Ut){Ut===null?nt.matrix.copy(xt.matrixWorld):(nt.matrix.copy(Ut.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(xt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(xt.projectionMatrix),nt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Ps*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=nt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(nt){return p[nt]};let wt=null;function Nt(nt,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){let Ut=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let qt=!1;Ut.length!==U.cameras.length&&(U.cameras.length=0,qt=!0);for(let jt=0;jt<Ut.length;jt++){let xe=Ut[jt],we=null;if(m!==null)we=m.getViewport(xe);else{let Qe=f.getViewSubImage(u,xe);we=Qe.viewport,jt===0&&(t.setRenderTargetTextures(E,Qe.colorTexture,Qe.depthStencilTexture),t.setRenderTarget(E))}let he=W[jt];he===void 0&&(he=new Un,he.layers.enable(jt),he.viewport=new Xe,W[jt]=he),he.matrix.fromArray(xe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(xe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(we.x,we.y,we.width,we.height),jt===0&&(U.matrix.copy(he.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),qt===!0&&U.cameras.push(he)}let Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let jt=f.getDepthInformation(Ut[0]);jt&&jt.isValid&&jt.texture&&d.init(jt,r.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let jt=0;jt<Ut.length;jt++){let xe=Ut[jt].camera;if(xe){let we=p[xe];we||(we=new Ra,p[xe]=we);let he=f.getCameraImage(xe);we.sourceTexture=he}}}}for(let Ut=0;Ut<D.length;Ut++){let qt=T[Ut],Ct=D[Ut];qt!==null&&Ct!==void 0&&Ct.update(qt,xt,c||a)}wt&&wt(nt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Qt=new am;Qt.setAnimationLoop(Nt),this.setAnimationLoop=function(nt){wt=nt},this.dispose=function(){}}},hS=new We,gm=new ce;gm.set(-1,0,0,0,1,0,0,0,1);function uS(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Ru(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,M,C,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(d,p):p.isMeshLambertMaterial?(s(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(d,p),f(d,p)):p.isMeshPhongMaterial?(s(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,E)):p.isMeshMatcapMaterial?(s(d,p),g(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),x(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,M,C):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Tn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Tn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let M=t.get(p),C=M.envMap,E=M.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(hS.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(gm),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,M,C){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*M,d.scale.value=C*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,M){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let M=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fS(i,t,e,n){let r={},s={};function a(M,C){let E=C.program;n.uniformBlockBinding(M,E,r[M.id])}function o(M,C){let E=r[M.id];E===void 0&&(g(M),E=l(M),r[M.id]=E,M.addEventListener("dispose",d));let D=C.program;n.updateUBOMapping(M,D);let T=t.render.frame;s[M.id]!==T&&(c(M),s[M.id]=T)}function l(M){let C=i.createBuffer(),E=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,D),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=r[M.id],E=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,y=E.length;T<y;T++){let w=E[T];if(Array.isArray(w))for(let B=0,I=w.length;B<I;B++)h(w[B],T,B,D);else h(w,T,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,C,E,D){if(u(M,C,E,D)===!0){let T=M.__offset,y=M.value;if(Array.isArray(y)){let w=0;for(let B=0;B<y.length;B++){let I=y[B],k=x(I,!0);f(I,M.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function f(M,C,E){typeof M=="number"||typeof M=="boolean"?C[E]=M:M.isMatrix3?(C[E]=M.elements[0],C[E+1]=M.elements[1],C[E+2]=M.elements[2],C[E+3]=0,C[E+4]=M.elements[3],C[E+5]=M.elements[4],C[E+6]=M.elements[5],C[E+7]=0,C[E+8]=M.elements[6],C[E+9]=M.elements[7],C[E+10]=M.elements[8],C[E+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-E),E):M.toArray(C,E)}function u(M,C,E,D){let T=M.value,y=C+"_"+E;if(Array.isArray(T)){D[y]===void 0&&(D[y]=[]);let w=D[y],B=!1;for(let I=0;I<T.length;I++)m(T[I],w,I)===!0&&(B=!0);return B}return m(T,D,y)}function m(M,C,E){if(C[E]===void 0)return typeof M=="number"||typeof M=="boolean"?C[E]=M:ArrayBuffer.isView(M)?C[E]=M.slice():C[E]=M.clone(),!0;{let D=C[E];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return C[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(D.equals(M)===!1)return D.copy(M),!0}}return!1}function g(M){let C=M.uniforms,E=0,D=16;for(let y=0,w=C.length;y<w;y++){let B=Array.isArray(C[y])?C[y]:[C[y]];for(let I=0,k=B.length;I<k;I++){let W=B[I],U=Array.isArray(W.value)?W.value:[W.value],X=Array.isArray(C[y])||Array.isArray(W.value),K=E;for(let q=0,ot=U.length;q<ot;q++){let Q=U[q],ut=x(Q,X),wt=E%D,Nt=wt%ut.boundary,Qt=wt+Nt;E+=Nt,Qt!==0&&D-Qt<ut.storage&&(E+=D-Qt),q===0&&(K=E),E+=ut.storage}let et=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new et((E-K)/Float32Array.BYTES_PER_ELEMENT),W.__offset=K}}let T=E%D;return T>0&&(E+=D-T),M.__size=E,M.__cache={},this}function x(M,C){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function d(M){let C=M.target;C.removeEventListener("dispose",d),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:p}}var dS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function pS(){return zi===null&&(zi=new fl(dS,16,16,Rr,wi),zi.name="DFG_LUT",zi.minFilter=Fn,zi.magFilter=Fn,zi.wrapS=Di,zi.wrapT=Di,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Sc=class{constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=qn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=m,d=new Set([kl,zl,Bl]),p=new Set([qn,bi,ks,jr,Fl,Ol]),M=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,T=null,y=[],w=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,W=null,U=null,X=null,K=null;this._outputColorSpace=ni;let et=0,q=0,ot=null,Q=-1,ut=null,wt=new Xe,Nt=new Xe,Qt=null,nt=new me(0),xt=0,Ut=e.width,qt=e.height,Ct=1,ie=null,Oe=null,jt=new Xe(0,0,Ut,qt),xe=new Xe(0,0,Ut,qt),we=!1,he=new yr,Qe=new dl,qe=!1,Bn=!1,ye=new We,Zn=new Y,Ze=new Xe,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function zn(){return ot===null?Ct:1}let V=n;function kn(b,z){return e.getContext(b,z)}let De,Ue,Tt,Ve,Jt,re,R,S,$,gt,it,bt,ft,ct,rt,At,kt,N,at,mt,yt,It,Lt;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),V===null){let z="webgl2";if(V=kn(z,b),V===null)throw kn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(b){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ae("WebGLRenderer: "+b.message),b}function ee(){De=new Ty(V),De.init(),yt=new oS(V,De),Ue=new py(V,De,t,yt),Tt=new sS(V,De),Ue.reversedDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),U=V.createFramebuffer(),X=V.createFramebuffer(),K=V.createFramebuffer(),Ve=new Cy(V),Jt=new XM,re=new aS(V,De,Tt,Jt,Ue,yt,Ve),R=new wy(I),S=new E_(V),It=new fy(V,S),$=new Ay(V,S,Ve,It),gt=new Py(V,$,S,It,Ve),N=new Ry(V,Ue,re),rt=new my(Jt),it=new WM(I,R,De,Ue,It,rt),bt=new uS(I,Jt),ft=new $M,ct=new QM(De),kt=new uy(I,R,Tt,gt,g,l),At=new rS(I,gt,Ue),Lt=new fS(V,Ve,Ue,Tt),at=new dy(V,De,Ve),mt=new Ey(V,De,Ve),Ve.programs=it.programs,I.capabilities=Ue,I.extensions=De,I.properties=Jt,I.renderLists=ft,I.shadowMap=At,I.state=Tt,I.info=Ve}x!==qn&&(B=new Dy(x,e.width,e.height,o,r,s));let pt=new Yu(I,V);this.xr=pt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let b=De.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=De.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(b){b===void 0||b===Ct||(Ct=b,this.setSize(Ut,qt,!1))},this.getSize=function(b){return b.set(Ut,qt)},this.setSize=function(b,z,tt=!0){if(pt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=b,qt=z,e.width=Math.floor(b*Ct),e.height=Math.floor(z*Ct),tt===!0&&(e.style.width=b+"px",e.style.height=z+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Ut*Ct,qt*Ct).floor()},this.setDrawingBufferSize=function(b,z,tt){Ut=b,qt=z,Ct=tt,e.width=Math.floor(b*tt),e.height=Math.floor(z*tt),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(x===qn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(wt)},this.getViewport=function(b){return b.copy(jt)},this.setViewport=function(b,z,tt,J){b.isVector4?jt.set(b.x,b.y,b.z,b.w):jt.set(b,z,tt,J),Tt.viewport(wt.copy(jt).multiplyScalar(zn()).round())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,z,tt,J){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,z,tt,J),Tt.scissor(Nt.copy(xe).multiplyScalar(zn()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(b){Tt.setScissorTest(we=b)},this.setOpaqueSort=function(b){ie=b},this.setTransparentSort=function(b){Oe=b},this.getClearColor=function(b){return b.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,tt=!0){let J=0;if(b){let j=!1;if(ot!==null){let Rt=ot.texture.format;j=d.has(Rt)}if(j){let Rt=ot.texture.type,Vt=p.has(Rt),Et=kt.getClearColor(),Ft=kt.getClearAlpha(),Zt=Et.r,se=Et.g,ve=Et.b;Vt?(M[0]=Zt,M[1]=se,M[2]=ve,M[3]=Ft,V.clearBufferuiv(V.COLOR,0,M)):(C[0]=Zt,C[1]=se,C[2]=ve,C[3]=Ft,V.clearBufferiv(V.COLOR,0,C))}else J|=V.COLOR_BUFFER_BIT}z&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),W=b},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),B!==null&&B.dispose(),kt.dispose(),ft.dispose(),ct.dispose(),re.dispose(),Jt.dispose(),R.dispose(),gt.dispose(),$.dispose(),It.dispose(),Lt.dispose(),it.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",to),pt.removeEventListener("sessionend",eo),Gi.stop()};function le(b){b.preventDefault(),Tu("WebGLRenderer: Context Lost."),k=!0}function Xt(){Tu("WebGLRenderer: Context Restored."),k=!1;let b=Ve.autoReset,z=At.enabled,tt=At.autoUpdate,J=At.needsUpdate,j=At.type;ee(),Ve.autoReset=b,At.enabled=z,At.autoUpdate=tt,At.needsUpdate=J,At.type=j}function Dt(b){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function fe(b){let z=b.target;z.removeEventListener("dispose",fe),$e(z)}function $e(b){An(b),Jt.remove(b)}function An(b){let z=Jt.get(b).programs;z!==void 0&&(z.forEach(function(tt){it.releaseProgram(tt)}),(b.isShaderMaterial||b.isNodeMaterial)&&it.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,tt,J,j,Rt){z===null&&(z=In);let Vt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Et=as(b,z,tt,J,j);Tt.setMaterial(J,Vt);let Ft=tt.index,Zt=1;if(J.wireframe===!0){if(Ft=$.getWireframeAttribute(tt),Ft===void 0)return;Zt=2}let se=tt.drawRange,ve=tt.attributes.position,Wt=se.start*Zt,de=(se.start+se.count)*Zt;Rt!==null&&(Wt=Math.max(Wt,Rt.start*Zt),de=Math.min(de,(Rt.start+Rt.count)*Zt)),Ft!==null?(Wt=Math.max(Wt,0),de=Math.min(de,Ft.count)):ve!=null&&(Wt=Math.max(Wt,0),de=Math.min(de,ve.count));let je=de-Wt;if(je<0||je===1/0)return;It.setup(j,J,Et,tt,Ft);let Le,Ne=at;if(Ft!==null&&(Le=S.get(Ft),Ne=mt,Ne.setIndex(Le)),j.isMesh)J.wireframe===!0?(Tt.setLineWidth(J.wireframeLinewidth*zn()),Ne.setMode(V.LINES)):Ne.setMode(V.TRIANGLES);else if(j.isLine){let mn=J.linewidth;mn===void 0&&(mn=1),Tt.setLineWidth(mn*zn()),j.isLineSegments?Ne.setMode(V.LINES):j.isLineLoop?Ne.setMode(V.LINE_LOOP):Ne.setMode(V.LINE_STRIP)}else j.isPoints?Ne.setMode(V.POINTS):j.isSprite&&Ne.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Ne.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let mn=j._multiDrawStarts,Gt=j._multiDrawCounts,tn=j._multiDrawCount,Se=Ft?S.get(Ft).bytesPerElement:1,Fe=Jt.get(J).currentProgram.getUniforms();for(let hn=0;hn<tn;hn++)Fe.setValue(V,"_gl_DrawID",hn),Ne.render(mn[hn]/Se,Gt[hn])}else if(j.isInstancedMesh)Ne.renderInstances(Wt,je,j.count);else if(tt.isInstancedBufferGeometry){let mn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Gt=Math.min(tt.instanceCount,mn);Ne.renderInstances(Wt,je,Gt)}else Ne.render(Wt,je)};function Zs(b,z,tt,J){W!==null&&b.isNodeMaterial&&W.setObject(J,b),qe===!0&&rt.setState(b,tt,!1),b.transparent===!0&&b.side===di&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,fr(b,z,J),b.side=Fi,b.needsUpdate=!0,fr(b,z,J),b.side=di):fr(b,z,J)}this.compile=function(b,z,tt=null){tt===null&&(tt=b),W!==null&&W.renderStart(b,z,tt),T=ct.get(tt),T.init(z),w.push(T),tt.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),b!==tt&&b.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),W!==null&&W.updateLights(T.state.lightsArray),Bn=this.localClippingEnabled,qe=rt.init(this.clippingPlanes,Bn),qe===!0&&rt.setGlobalState(this.clippingPlanes,z),W!==null&&At.render(T.state.shadowsArray,tt,z);let J=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Rt=j.material;if(Rt)if(Array.isArray(Rt))for(let Vt=0;Vt<Rt.length;Vt++){let Et=Rt[Vt];Zs(Et,tt,z,j),J.add(Et)}else Zs(Rt,tt,z,j),J.add(Rt)}),T=w.pop(),W!==null&&W.renderEnd(),J},this.compileAsync=function(b,z,tt=null){let J=this.compile(b,z,tt);return new Promise(j=>{function Rt(){if(J.forEach(function(Vt){let Ft=Jt.get(Vt).currentProgram;(Ft===void 0||Ft.isReady())&&J.delete(Vt)}),J.size===0){j(b);return}setTimeout(Rt,10)}De.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ns=null;function Pr(b){ns&&ns(b)}function to(){Gi.stop()}function eo(){Gi.start()}let Gi=new am;Gi.setAnimationLoop(Pr),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(b){ns=b,pt.setAnimationLoop(b),b===null?Gi.stop():Gi.start()},pt.addEventListener("sessionstart",to),pt.addEventListener("sessionend",eo),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;W!==null&&W.renderStart(b,z);let tt=pt.enabled===!0&&pt.isPresenting===!0,J=B!==null&&(ot===null||tt)&&B.begin(I,ot);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,z,ot),T=ct.get(b,w.length),T.init(z),T.state.textureUnits=re.getTextureUnits(),w.push(T),ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Qe.setFromArrayCamera(z):he.setFromProjectionMatrix(ye,ui,z.reversedDepth),Bn=this.localClippingEnabled,qe=rt.init(this.clippingPlanes,Bn),D=ft.get(b,y.length),D.init(),y.push(D),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Vt=I.xr.getDepthSensingMesh();Vt!==null&&js(Vt,z,-1/0,I.sortObjects)}js(b,z,0,I.sortObjects),D.finish(),W!==null&&W.updateLights(T.state.lightsArray),I.sortObjects===!0&&D.sort(ie,Oe),Dn=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Dn&&kt.addToRenderList(D,b),this.info.autoReset===!0&&this.info.reset(),qe===!0&&rt.beginShadows();let j=T.state.shadowsArray;if(At.render(j,b,z),qe===!0&&rt.endShadows(),(J&&B.hasRenderPass())===!1){let Vt=D.opaque,Et=D.transmissive;if(T.setupLights(),z.isArrayCamera){let Ft=z.cameras;if(Et.length>0)for(let Zt=0,se=Ft.length;Zt<se;Zt++){let ve=Ft[Zt];rs(Vt,Et,b,ve)}Dn&&kt.render(b);for(let Zt=0,se=Ft.length;Zt<se;Zt++){let ve=Ft[Zt];is(D,b,ve,ve.viewport)}}else Et.length>0&&rs(Vt,Et,b,z),Dn&&kt.render(b),is(D,b,z)}ot!==null&&q===0&&(re.updateMultisampleRenderTarget(ot),re.updateRenderTargetMipmap(ot)),J&&B.end(I),b.isScene===!0&&b.onAfterRender(I,b,z),It.resetDefaultState(),Q=-1,ut=null,w.pop(),w.length>0?(T=w[w.length-1],re.setTextureUnits(T.state.textureUnits),qe===!0&&rt.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,W!==null&&W.renderEnd()};function js(b,z,tt,J){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)tt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Vt=z.isArrayCamera?Qe:he;if(!b.frustumCulled||b.intersectsFrustum(Vt)){J&&Ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);let Et=gt.update(b),Ft=b.material;Ft.visible&&D.push(b,Et,Ft,tt,Ze.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let Vt=z.isArrayCamera?Qe:he;if(!b.frustumCulled||b.intersectsFrustum(Vt)){let Et=gt.update(b),Ft=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ze.copy(b.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ze.copy(Et.boundingSphere.center)),Ze.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(Ft)){let Zt=Et.groups;for(let se=0,ve=Zt.length;se<ve;se++){let Wt=Zt[se],de=Ft[Wt.materialIndex];de&&de.visible&&D.push(b,Et,de,tt,Ze.z,Wt,z)}}else Ft.visible&&D.push(b,Et,Ft,tt,Ze.z,null,z)}}}let Rt=b.children;for(let Vt=0,Et=Rt.length;Vt<Et;Vt++)js(Rt[Vt],z,tt,J)}function is(b,z,tt,J){let{opaque:j,transmissive:Rt,transparent:Vt}=b;T.setupLightsView(tt),qe===!0&&rt.setGlobalState(I.clippingPlanes,tt),J&&Tt.viewport(wt.copy(J)),j.length>0&&ss(j,z,tt),Rt.length>0&&ss(Rt,z,tt),Vt.length>0&&ss(Vt,z,tt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function rs(b,z,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){let Wt=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new ri(1,1,{generateMipmaps:!0,type:Wt?wi:qn,minFilter:Zr,samples:Math.max(4,Ue.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Rt=T.state.transmissionRenderTarget[J.id],Vt=J.viewport||wt;Rt.setSize(Vt.z*I.transmissionResolutionScale,Vt.w*I.transmissionResolutionScale);let Et=I.getRenderTarget(),Ft=I.getActiveCubeFace(),Zt=I.getActiveMipmapLevel();I.setRenderTarget(Rt),I.getClearColor(nt),xt=I.getClearAlpha(),xt<1&&I.setClearColor(16777215,.5),I.clear(),Dn&&kt.render(tt);let se=I.toneMapping;I.toneMapping=Oi;let ve=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),qe===!0&&rt.setGlobalState(I.clippingPlanes,J),ss(b,tt,J),re.updateMultisampleRenderTarget(Rt),re.updateRenderTargetMipmap(Rt),De.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let de=0,je=z.length;de<je;de++){let Le=z[de],{object:Ne,geometry:mn,material:Gt,group:tn}=Le;if(Gt.side===di&&Ne.layers.test(J.layers)){let Se=Gt.side;Gt.side=Tn,Gt.needsUpdate=!0,no(Ne,tt,J,mn,Gt,tn),Gt.side=Se,Gt.needsUpdate=!0,Wt=!0}}Wt===!0&&(re.updateMultisampleRenderTarget(Rt),re.updateRenderTargetMipmap(Rt))}I.setRenderTarget(Et,Ft,Zt),I.setClearColor(nt,xt),ve!==void 0&&(J.viewport=ve),I.toneMapping=se}function ss(b,z,tt){let J=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Rt=b.length;j<Rt;j++){let Vt=b[j],{object:Et,geometry:Ft,group:Zt}=Vt,se=Vt.material;se.allowOverride===!0&&J!==null&&(se=J),Et.layers.test(tt.layers)&&no(Et,z,tt,Ft,se,Zt)}}function no(b,z,tt,J,j,Rt){W!==null&&j.isNodeMaterial&&W.setObject(b,j),b.onBeforeRender(I,z,tt,J,j,Rt),b.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(I,z,tt,J,b,Rt),j.transparent===!0&&j.side===di&&j.forceSinglePass===!1?(j.side=Tn,j.needsUpdate=!0,I.renderBufferDirect(tt,z,J,j,b,Rt),j.side=Fi,j.needsUpdate=!0,I.renderBufferDirect(tt,z,J,j,b,Rt),j.side=di):I.renderBufferDirect(tt,z,J,j,b,Rt),b.onAfterRender(I,z,tt,J,j,Rt)}function io(b){let z=0;for(let tt of b)tt.texture!==null&&z++;return z}function fr(b,z,tt){z.isScene!==!0&&(z=In);let J=Jt.get(b),j=T.state.lights,Rt=T.state.shadowsArray,Vt=j.state.version,Et=it.getParameters(b,j.state,Rt,z,tt,T.state.lightProbeGridArray),Ft=it.getProgramCacheKey(Et),Zt=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let se=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=R.get(b.envMap||J.environment,se),J.envMapRotation=J.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Zt===void 0&&(b.addEventListener("dispose",fe),Zt=new Map,J.programs=Zt,J.programVariants=new Map);let ve=Zt.get(Ft);if(ve!==void 0){if(J.currentProgram===ve&&J.lightsStateVersion===Vt)return so(b,Et),ve}else Et.uniforms=it.getUniforms(b),W!==null&&b.isNodeMaterial&&W.build(b,tt,Et),b.onBeforeCompile(Et,I),ve=it.acquireProgram(Et,Ft),Zt.set(Ft,ve),J.uniforms=Et.uniforms;let Wt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Wt.clippingPlanes=rt.uniform),so(b,Et),J.needsLights=Gc(b),J.lightsStateVersion=Vt,J.needsLights&&(Wt.ambientLightColor.value=j.state.ambient,Wt.sunLights.value=j.state.sun,Wt.sunLightShadows.value=j.state.sunShadow,Wt.directionalLights.value=j.state.directional,Wt.directionalLightShadows.value=j.state.directionalShadow,Wt.spotLights.value=j.state.spot,Wt.spotLightShadows.value=j.state.spotShadow,Wt.rectAreaLights.value=j.state.rectArea,Wt.ltc_1.value=j.state.rectAreaLTC1,Wt.ltc_2.value=j.state.rectAreaLTC2,Wt.pointLights.value=j.state.point,Wt.pointLightShadows.value=j.state.pointShadow,Wt.hemisphereLights.value=j.state.hemi,Wt.sunShadowMatrix.value=j.state.sunShadowMatrix,Wt.sunShadowCascade.value=j.state.sunShadowCascade,Wt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Wt.spotLightMatrix.value=j.state.spotLightMatrix,Wt.spotLightMap.value=j.state.spotLightMap,Wt.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=io(T.state.lightProbeGridArray),J.currentProgram=ve,J.uniformsList=null,ve}function kc(b,z,tt,J,j){let Rt=Jt.get(b),Vt=Rt.currentProgram.id+","+J+","+j,Et=Rt.programVariants.get(Vt);return Et===void 0?(Et=fr(b,z,tt),Rt.programVariants.set(Vt,Et)):(Rt.currentProgram=Et,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=j),Et}function ro(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=Gs.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function so(b,z){let tt=Jt.get(b);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function as(b,z,tt,J,j){z.isScene!==!0&&(z=In),re.resetTextureUnits();let Rt=z.fog,Vt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,Et=ot===null?I.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Me.workingColorSpace,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Zt=R.get(J.envMap||Vt,Ft),se=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ve=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Wt=!!tt.morphAttributes.position,de=!!tt.morphAttributes.normal,je=!!tt.morphAttributes.color,Le=Oi;J.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Le=I.toneMapping);let Ne=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,mn=Ne!==void 0?Ne.length:0,Gt=Jt.get(J),tn=T.state.lights;if(qe===!0&&(Bn===!0||b!==ut)){let Be=b===ut&&J.id===Q;rt.setState(J,b,Be)}let Se=!1,Fe=!1;J.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==tn.state.version||j.isBatchedMesh&&Gt.batching===!1||!j.isBatchedMesh&&Gt.batching===!0||j.isBatchedMesh&&Gt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Gt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Gt.instancing===!1||!j.isInstancedMesh&&Gt.instancing===!0||j.isSkinnedMesh&&Gt.skinning===!1||!j.isSkinnedMesh&&Gt.skinning===!0||j.isInstancedMesh&&Gt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Gt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Gt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Gt.instancingMorph===!1&&j.morphTexture!==null||Gt.envMap!==Zt||J.fog===!0&&Gt.fog!==Rt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==rt.numPlanes||Gt.numIntersection!==rt.numIntersection)||Gt.vertexAlphas!==se||Gt.vertexTangents!==ve||Gt.morphTargets!==Wt||Gt.morphNormals!==de||Gt.morphColors!==je||Gt.morphTargetsCount!==mn||Gt.numLightProbeGrids!==io(T.state.lightProbeGridArray)?Se=!0:(Gt.outputColorSpace!==Et||Gt.toneMapping!==Le)&&(Fe=!0):(Se=!0,Gt.__version=J.version);let hn=Gt.currentProgram;(Se===!0||Fe===!0)&&(hn=Fe===!0?kc(J,z,j,Et,Le):fr(J,z,j),W&&J.isNodeMaterial&&W.onUpdateProgram(J,hn,Gt));let os=!1,ai=!1,Hi=!1,be=hn.getUniforms(),sn=Gt.uniforms;if(Tt.useProgram(hn.program)&&(os=!0,ai=!0,Hi=!0),J.id!==Q&&(Q=J.id,ai=!0),os||ut!==b){Tt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),be.setValue(V,"projectionMatrix",b.projectionMatrix),be.setValue(V,"viewMatrix",b.matrixWorldInverse);let an=be.map.cameraPosition;an!==void 0&&an.setValue(V,Zn.setFromMatrixPosition(b.matrixWorld)),Ue.logarithmicDepthBuffer&&be.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&be.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),ut!==b&&(ut=b,ai=!0,Hi=!0)}if(Gt.needsLights&&(tn.state.sunShadowMap.length>0&&be.setValue(V,"sunShadowMap",tn.state.sunShadowMap,re),tn.state.directionalShadowMap.length>0&&be.setValue(V,"directionalShadowMap",tn.state.directionalShadowMap,re),tn.state.spotShadowMap.length>0&&be.setValue(V,"spotShadowMap",tn.state.spotShadowMap,re),tn.state.pointShadowMap.length>0&&be.setValue(V,"pointShadowMap",tn.state.pointShadowMap,re)),j.isSkinnedMesh){be.setOptional(V,j,"bindMatrix"),be.setOptional(V,j,"bindMatrixInverse");let Be=j.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),be.setValue(V,"boneTexture",Be.boneTexture,re))}j.isBatchedMesh&&(be.setOptional(V,j,"batchingTexture"),be.setValue(V,"batchingTexture",j._matricesTexture,re),be.setOptional(V,j,"batchingIdTexture"),be.setValue(V,"batchingIdTexture",j._indirectTexture,re),be.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&be.setValue(V,"batchingColorTexture",j._colorsTexture,re));let jn=tt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&N.update(j,tt,hn),(ai||Gt.receiveShadow!==j.receiveShadow)&&(Gt.receiveShadow=j.receiveShadow,be.setValue(V,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=pS()),ai){if(be.setValue(V,"toneMappingExposure",I.toneMappingExposure),Gt.needsLights&&Vc(sn,Hi),Rt&&J.fog===!0&&bt.refreshFogUniforms(sn,Rt),bt.refreshMaterialUniforms(sn,J,Ct,qt,T.state.transmissionRenderTarget[b.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Be=E,an=0;for(let oi of T.state.lightProbeGridArray)oi.texture!==null&&(Be.textures[an]=oi.texture,Be.min[an]=oi.boundingBox.min,Be.max[an]=oi.boundingBox.max,Be.resolution[an]=oi.resolution,Be.intensity[an]=oi.intensity,an++);for(let oi in Be)Be[oi].length=an;sn.probesSH.value=Be.textures,sn.probesMin.value=Be.min,sn.probesMax.value=Be.max,sn.probesResolution.value=Be.resolution,sn.probesIntensity.value=Be.intensity}Gs.upload(V,ro(Gt),sn,re)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Gs.upload(V,ro(Gt),sn,re),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&be.setValue(V,"center",j.center),be.setValue(V,"modelViewMatrix",j.modelViewMatrix),be.setValue(V,"normalMatrix",j.normalMatrix),be.setValue(V,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Be=J.uniformsGroups;for(let an=0,oi=Be.length;an<oi;an++){let ao=Be[an];Lt.update(ao,hn),Lt.bind(ao,hn)}}return hn}function Vc(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Gc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(b,z,tt){let J=Jt.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Jt.get(b.texture).__webglTexture=z,Jt.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let tt=Jt.get(b);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,tt=0){ot=b,et=z,q=tt;let J=null,j=!1,Rt=!1;if(b){let Et=Jt.get(b);if(Et.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(V.FRAMEBUFFER,Et.__webglFramebuffer),wt.copy(b.viewport),Nt.copy(b.scissor),Qt=b.scissorTest,Tt.viewport(wt),Tt.scissor(Nt),Tt.setScissorTest(Qt),Q=-1;return}else if(Et.__webglFramebuffer===void 0)re.setupRenderTarget(b);else if(Et.__hasExternalTextures)re.rebindTextures(b,Jt.get(b.texture).__webglTexture,Jt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let se=b.depthTexture;if(Et.__boundDepthTexture!==se){if(se!==null&&Jt.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(b)}}let Ft=b.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);let Zt=Jt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?J=Zt[z][tt]:J=Zt[z],j=!0):b.samples>0&&re.useMultisampledRTT(b)===!1?J=Jt.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?J=Zt[tt]:J=Zt,wt.copy(b.viewport),Nt.copy(b.scissor),Qt=b.scissorTest}else wt.copy(jt).multiplyScalar(Ct).round(),Nt.copy(xe).multiplyScalar(Ct).round(),Qt=we;if(tt!==0&&(J=U),Tt.bindFramebuffer(V.FRAMEBUFFER,J)&&Tt.drawBuffers(b,J),Tt.viewport(wt),Tt.scissor(Nt),Tt.setScissorTest(Qt),j){let Et=Jt.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,tt)}else if(Rt){let Et=z;for(let Ft=0;Ft<b.textures.length;Ft++){let Zt=Jt.get(b.textures[Ft]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ft,Zt.__webglTexture,tt,Et)}}else if(b!==null&&tt!==0){let Et=Jt.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,tt)}Q=-1};function Ir(b){let z=Jt.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Ue.textureFormatReadable(b.format),z.__typeReadable=Ue.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,tt,J,j,Rt,Vt,Et=0){if(!(b&&b.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Jt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ft=Ft[Vt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Zt=Tt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,Ft);try{let se=b.textures[Et],ve=se.format,Wt=se.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let de=Ir(se);if(de.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-J&&tt>=0&&tt<=b.height-j&&V.readPixels(z,tt,J,j,yt.convert(ve),yt.convert(Wt),Rt)}finally{Tt.bindFramebuffer(V.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(b,z,tt,J,j,Rt,Vt,Et=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Jt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ft=Ft[Vt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(z>=0&&z<=b.width-J&&tt>=0&&tt<=b.height-j){let Zt=Tt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,Ft);let se=b.textures[Et],ve=se.format,Wt=se.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let de=Ir(se);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,je),V.bufferData(V.PIXEL_PACK_BUFFER,Rt.byteLength,V.STREAM_READ),V.readPixels(z,tt,J,j,yt.convert(ve),yt.convert(Wt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(V.READ_FRAMEBUFFER,Zt);let Le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ip(V,Le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,je),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Rt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(je),V.deleteSync(Le),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,tt=0){let J=Math.pow(2,-tt),j=Math.floor(b.image.width*J),Rt=Math.floor(b.image.height*J),Vt=z!==null?z.x:0,Et=z!==null?z.y:0;re.setTexture2D(b,0),Tt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,tt,0,0,Vt,Et,j,Rt),Tt.unbindTexture()},this.copyTextureToTexture=function(b,z,tt=null,J=null,j=0,Rt=0){let Vt,Et,Ft,Zt,se,ve,Wt,de,je,Le=b.isCompressedTexture?b.mipmaps[Rt]:b.image;if(tt!==null)Vt=tt.max.x-tt.min.x,Et=tt.max.y-tt.min.y,Ft=tt.isBox3?tt.max.z-tt.min.z:1,Zt=tt.min.x,se=tt.min.y,ve=tt.isBox3?tt.min.z:0;else{let be=Math.pow(2,-j);Vt=Math.floor(b.width*be),Et=Math.floor(b.height*be),b.isDataArrayTexture?Ft=Le.depth:b.isData3DTexture?Ft=Math.floor(Le.depth*be):Ft=1,Zt=0,se=0,ve=0}J!==null?(Wt=J.x,de=J.y,je=J.z):(Wt=0,de=0,je=0);let Ne=yt.convert(z.format),mn=yt.convert(z.type),Gt;z.isData3DTexture?(re.setTexture3D(z,0),Gt=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(re.setTexture2DArray(z,0),Gt=V.TEXTURE_2D_ARRAY):(re.setTexture2D(z,0),Gt=V.TEXTURE_2D),Tt.activeTexture(V.TEXTURE0),Tt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),Tt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Tt.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let tn=Tt.getParameter(V.UNPACK_ROW_LENGTH),Se=Tt.getParameter(V.UNPACK_IMAGE_HEIGHT),Fe=Tt.getParameter(V.UNPACK_SKIP_PIXELS),hn=Tt.getParameter(V.UNPACK_SKIP_ROWS),os=Tt.getParameter(V.UNPACK_SKIP_IMAGES);Tt.pixelStorei(V.UNPACK_ROW_LENGTH,Le.width),Tt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Le.height),Tt.pixelStorei(V.UNPACK_SKIP_PIXELS,Zt),Tt.pixelStorei(V.UNPACK_SKIP_ROWS,se),Tt.pixelStorei(V.UNPACK_SKIP_IMAGES,ve);let ai=b.isDataArrayTexture||b.isData3DTexture,Hi=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let be=Jt.get(b),sn=Jt.get(z),jn=Jt.get(be.__renderTarget),Be=Jt.get(sn.__renderTarget);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,jn.__webglFramebuffer),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let an=0;an<Ft;an++)ai&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Jt.get(b).__webglTexture,j,ve+an),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Jt.get(z).__webglTexture,Rt,je+an)),V.blitFramebuffer(Zt,se,Zt+Vt,se+Et,Wt,de,Wt+Vt,de+Et,V.DEPTH_BUFFER_BIT,V.NEAREST);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||Jt.has(b)){let be=Jt.get(b),sn=Jt.get(z);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,X),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,K);for(let jn=0;jn<Ft;jn++)ai?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.__webglTexture,j,ve+jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,j),Hi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,sn.__webglTexture,Rt,je+jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,sn.__webglTexture,Rt),j!==0?V.blitFramebuffer(Zt,se,Zt+Vt,se+Et,Wt,de,Wt+Vt,de+Et,V.COLOR_BUFFER_BIT,V.NEAREST):Hi?V.copyTexSubImage3D(Gt,Rt,Wt,de,je+jn,Zt,se,Vt,Et):V.copyTexSubImage2D(Gt,Rt,Wt,de,Zt,se,Vt,Et);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Hi?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(Gt,Rt,Wt,de,je,Vt,Et,Ft,Ne,mn,Le.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Gt,Rt,Wt,de,je,Le.width,Le.height,Ft,Ne,Le.data):V.texSubImage3D(Gt,Rt,Wt,de,je,Vt,Et,Ft,Ne,mn,Le):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Rt,Wt,de,Vt,Et,Ne,mn,Le.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Rt,Wt,de,Le.width,Le.height,Ne,Le.data):V.texSubImage2D(V.TEXTURE_2D,Rt,Wt,de,Vt,Et,Ne,mn,Le);Tt.pixelStorei(V.UNPACK_ROW_LENGTH,tn),Tt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Se),Tt.pixelStorei(V.UNPACK_SKIP_PIXELS,Fe),Tt.pixelStorei(V.UNPACK_SKIP_ROWS,hn),Tt.pixelStorei(V.UNPACK_SKIP_IMAGES,os),Rt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Gt),Tt.unbindTexture()},this.initRenderTarget=function(b){Jt.get(b).__webglFramebuffer===void 0&&re.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?re.setTextureCube(b,0):b.isData3DTexture?re.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?re.setTexture2DArray(b,0):re.setTexture2D(b,0),Tt.unbindTexture()},this.resetState=function(){et=0,q=0,ot=null,Tt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var _m={type:"change"},ju={type:"start"},xm={type:"end"},Tc=new xr,vm=new Nn,mS=Math.cos(70*Cu.DEG2RAD),pn=new Y,$n=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zu=1e-6,Ac=class extends Oa{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ar.ROTATE,MIDDLE:Ar.DOLLY,RIGHT:Ar.PAN},this.touches={ONE:Er.ROTATE,TWO:Er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new ii,this._lastTargetPosition=new Y,this._quat=new ii().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new Y,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new Y,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_S.bind(this),this._onPointerDown=gS.bind(this),this._onPointerUp=vS.bind(this),this._onContextMenu=TS.bind(this),this._onMouseWheel=MS.bind(this),this._onKeyDown=SS.bind(this),this._onTouchStart=bS.bind(this),this._onTouchMove=wS.bind(this),this._onMouseDown=xS.bind(this),this._onMouseMove=yS.bind(this),this._interceptControlDown=AS.bind(this),this._interceptControlUp=ES.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ee.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(_m),this.update(),this.state=Ee.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;pn.copy(e).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=$n:n>Math.PI&&(n-=$n),r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),e.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=pn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tc.origin.copy(this.object.position),Tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tc.direction))<mS?this.object.lookAt(this.target):(vm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tc.intersectPlane(vm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Zu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zu||this._lastTargetPosition.distanceToSquared(this.target)>Zu?(this.dispatchEvent(_m),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$n/60*this.autoRotateSpeed*t:$n/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pn.setFromMatrixColumn(e,0),pn.multiplyScalar(-t),this._panOffset.add(pn)}_panUp(t,e){this.screenSpacePanning===!0?pn.setFromMatrixColumn(e,1):(pn.setFromMatrixColumn(e,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(t),this._panOffset.add(pn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;pn.copy(r).sub(this.target);let s=pn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _S(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function vS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xm),this.state=Ee.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function xS(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ar.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ee.DOLLY;break;case Ar.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}break;case Ar.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(ju)}function yS(i){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function MS(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(i.preventDefault(),this.dispatchEvent(ju),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xm))}function SS(i){this.enabled!==!1&&this._handleKeyDown(i)}function bS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Er.ROTATE:if(this.enableRotate===!1){this.state=Ee.NONE;break}this._handleTouchStartRotate(i),this.state=Ee.TOUCH_ROTATE;break;case Er.PAN:if(this.enablePan===!1){this.state=Ee.NONE;break}this._handleTouchStartPan(i),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case Er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ee.TOUCH_DOLLY_PAN;break;case Er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(ju)}function wS(i){switch(this._trackPointer(i),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ee.NONE}}function TS(i){this.enabled!==!1&&i.preventDefault()}function AS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ES(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ju=new Y(0,0,1);function CS(i,t,e,n=34){let r=e.length/3,s=new Float32Array(e.length),a=Math.cos(n*Math.PI/180),o=i.length/t,l=new Uint32Array(o+1);for(let x=0;x<r;x++){let d=e[x*3]*t,p=e[x*3+1]*t,M=e[x*3+2]*t,C=i[p]-i[d],E=i[p+1]-i[d+1],D=i[p+2]-i[d+2],T=i[M]-i[d],y=i[M+1]-i[d+1],w=i[M+2]-i[d+2];s[x*3]=E*w-D*y,s[x*3+1]=D*T-C*w,s[x*3+2]=C*y-E*T;for(let B=0;B<3;B++)l[e[x*3+B]+1]++}for(let x=0;x<o;x++)l[x+1]+=l[x];let c=l.slice(),h=new Uint32Array(e.length);for(let x=0;x<e.length;x++)h[c[e[x]]++]=x/3|0;let f=new Float32Array(e.length*3),u=new Float32Array(e.length*3),m=new Float32Array(r);for(let x=0;x<r;x++)m[x]=Math.hypot(s[x*3],s[x*3+1],s[x*3+2])||1e-9;for(let x=0;x<e.length;x++){let d=x/3|0,p=e[x],M=p*t;f[x*3]=i[M],f[x*3+1]=i[M+1],f[x*3+2]=i[M+2];let C=s[d*3]/m[d],E=s[d*3+1]/m[d],D=s[d*3+2]/m[d],T=0,y=0,w=0;for(let I=l[p];I<l[p+1];I++){let k=h[I],W=s[k*3],U=s[k*3+1],X=s[k*3+2];(k===d||(C*W+E*U+D*X)/m[k]>a)&&(T+=W,y+=U,w+=X)}let B=Math.hypot(T,y,w)||1;u[x*3]=T/B,u[x*3+1]=y/B,u[x*3+2]=w/B}let g=new bn;return g.setAttribute("position",new Sn(f,3)),g.setAttribute("normal",new Sn(u,3)),g}function RS(i){let t=new bn;return t.setAttribute("position",new Sn(i,3)),t.computeVertexNormals(),t}function PS(i,t){let e=new Ia({color:i,roughness:.38,metalness:0,envMapIntensity:1,side:di});return e.userData.u={uLayer:{value:.6},uClip:{value:1e6},uGlow:{value:new me(i)}},e.onBeforeCompile=n=>{Object.assign(n.uniforms,e.userData.u),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform float uLayer,uClip;uniform vec3 uGlow;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vP.z>uClip)discard;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float t=vP.z/uLayer, w=fwidth(t), a=.42*(1.-smoothstep(.2,.55,w)); vec3 up=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz); float side=1.-abs(dot(normal,up)); normal=normalize(normal+up*sin(t*6.2832)*a*side); }`).replace("#include <opaque_fragment>",`if(uClip<1e5&&vP.z>uClip-uLayer*1.6){outgoingLight=mix(outgoingLight,uGlow*1.35+.12,.75);}
#include <opaque_fragment>`)},e}function IS(i){let t=new Ns,e=(s,a,o,l,c,h,f,u=Fi)=>{let m=new wn(new Mr(s,a,o),new Xr({color:new me().setScalar(f),side:u}));m.position.set(l,c,h),t.add(m)};e(20,20,20,0,0,4,.52,Tn),e(20,20,.1,0,0,-5.5,.62),e(7,7,.1,-1,-1,13.5,4.6),e(.1,8,7,-9.6,-1,5,4.2),e(7,.1,2.6,-2,-9.6,7,3.2),e(.1,9,9,9.6,0,3,.55);let n=new Hs(i),r=n.fromScene(t,.035).texture;return n.dispose(),r}function DS(){return new fi({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uC:{value:new te},uR:{value:200},uK:{value:10}},vertexShader:"varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xy;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vW;uniform vec2 uC;uniform float uR,uK;
      float g(vec2 p,float s,float w){vec2 f=fwidth(p),d=abs(fract(p/s-.5)-.5)*s;vec2 a=1.-smoothstep(f*(w-.5),f*(w+.5),d);return max(a.x,a.y)*(1.-smoothstep(s*.12,s*.4,max(f.x,f.y)));}
      void main(){float k=1.-smoothstep(.25,1.,length(vW-uC)/uR);float a=max(g(vW,uK,.62)*.26,g(vW,uK*5.,.8)*.42);gl_FragColor=vec4(1.,1.,1.,min(1.,a*k*2.1));if(gl_FragColor.a<.004)discard;}`})}var Ec=class{constructor(t,e={}){this.host=t,this.on=e;let n=this.r=new Sc({antialias:!0,alpha:!0,preserveDrawingBuffer:!!e.keep,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0,n.shadowMap.type=qr,this.cap=2,this.cold=!e.keep,n.toneMapping=Ba,n.toneMappingExposure=1.12,n.setClearColor(0,0),this.el=n.domElement,this.el.setAttribute("aria-label","\u041E\u0431\u044A\u0451\u043C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C"),this.el.setAttribute("role","img"),t.prepend(this.el);let r=this.s=new Ns;r.environment=IS(n),r.environmentIntensity=.95,this.cam=new Un(30,1,1,6e3),this.cam.up.copy(Ju),this.cam.position.set(150,-230,150),this.sun=new Ua(16777215,1.25),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.radius=7,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.6,r.add(this.sun,this.sun.target),this.floor=new wn(new Sr(1,1),new Pa({opacity:.2,color:1841722})),this.floor.receiveShadow=!0,this.floor.position.z=-.02,r.add(this.floor),this.bed=new wn(new Sr(1,1),DS()),this.bed.position.z=-.05,this.bed.renderOrder=-1,r.add(this.bed),this.mat=PS(16764968),this.model=new wn(new bn,this.mat),this.model.castShadow=this.model.receiveShadow=!0,this.model.frustumCulled=!1,r.add(this.model),this.looseG=new er,r.add(this.looseG),this.ghost=new wn(new bn,new Xr({color:1841722,transparent:!0,opacity:.16,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.ghost.renderOrder=3,this.ghost.visible=!1,r.add(this.ghost),this.dims=new Aa(new bn().setAttribute("position",new Sn(new Float32Array(54),3)),new Us({color:1841722,transparent:!0,opacity:.62,toneMapped:!1})),this.dims.frustumCulled=!1,r.add(this.dims),this.tags=e.keep?[]:["w","d","h"].map(()=>{let a=document.createElement("span");return a.className="dim",a.hidden=!0,t.append(a),a});let s=this.o=new Ac(this.cam,this.el);s.enableDamping=!0,s.dampingFactor=.09,s.minDistance=25,s.maxDistance=2400,s.maxPolarAngle=Math.PI*.56,s.rotateSpeed=.85,s.zoomSpeed=.9,s.addEventListener("change",()=>this.ask()),this.size=[60,60,40],this.center=new Y(0,0,15),this.ray=new Fa,this.grow=null,this.pointer(),e.keep||(new ResizeObserver(()=>this.fit()).observe(t),this.fit())}fit(t=this.host.clientWidth,e=this.host.clientHeight,n=Math.min(devicePixelRatio||1,this.cap)){!t||!e||(this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.w=t,this.h=e,this.ask())}ask(){this.busy||this.cold||(this.busy=!0,requestAnimationFrame(t=>{this.busy=!1,this.pace(t),this.draw()}))}async warm(){try{await Promise.race([this.r.compileAsync(this.s,this.cam),new Promise(t=>setTimeout(t,2500))])}catch{}this.cold=!1,this.draw()}pace(t){let e=t-(this.t0||0);if(this.t0=t,e>160||this.heavy){this.heavy=!1;return}this.slow=Math.max(0,(this.slow||0)+(e>27?1:-.6)),this.slow>12&&this.cap>1&&(this.slow=0,this.cap=Math.max(1,Math.min(this.cap,devicePixelRatio||1)-.5),this.fit())}color(t){this.mat.color.set(t),this.mat.userData.u.uGlow.value.set(t);let e=this.mat.color;this.ghost.material.color.set(e.r*.3+e.g*.6+e.b*.1>.16?1841722:16777215),this.looseG.children.forEach(n=>n.material.color.set(t)),this.ask()}show(t){this.res=t,this.heavy=!0,this.r.shadowMap.needsUpdate=!0,this.model.geometry.dispose(),this.model.geometry=t.mesh?CS(t.mesh.v,t.mesh.np,t.mesh.t):new bn,this.model.visible=!!t.mesh,this.looseG.children.slice().forEach(o=>{o.geometry.dispose(),this.looseG.remove(o)});for(let o of t.loose||[]){let l=new wn(RS(o.w),this.mat);l.castShadow=l.receiveShadow=!0,l.userData.id=o.o.id,this.looseG.add(l)}let e=t.box;e&&(this.size=t.size,this.center.set((e.min[0]+e.max[0])/2,(e.min[1]+e.max[1])/2,(e.min[2]+e.max[2])/2));let n=Math.max(30,Math.hypot(...this.size)/2),r=this.center;this.R=n,this.sun.position.set(r.x-n*1.1,r.y-n*1.5,r.z+n*3),this.sun.target.position.copy(r);let s=this.sun.shadow.camera;s.left=s.bottom=-n*1.7,s.right=s.top=n*1.7,s.near=.1,s.far=n*8,s.updateProjectionMatrix(),this.floor.scale.set(n*9,n*9,1),this.floor.position.x=r.x,this.floor.position.y=r.y,this.bed.scale.setScalar(n*9),this.bed.position.x=r.x,this.bed.position.y=r.y;let a=this.bed.material.uniforms;a.uC.value.set(r.x,r.y),a.uR.value=n*3.4,a.uK.value=n>420?50:10,this.mat.userData.u.uLayer.value=Math.max(.4,n/85),this.measure(),this.ask()}far(t){let e=this.res&&this.res.box,n=Math.tan(this.cam.fov*Math.PI/360),r=n*this.cam.aspect;if(!e)return 260;let s=t.clone().normalize(),a=new Y().crossVectors(Ju,s).normalize(),o=new Y().crossVectors(s,a),l=this.on.keep?.94:this.tight?.8:.74,c=this.on.keep?.94:this.tight?.84:.7,h=this.on.keep||this.tight?0:Math.max(3,this.R*.1),f=30;for(let u=0;u<8;u++){let m=new Y(u&1?e.max[0]+h:e.min[0]-h,u&2?e.max[1]+h:e.min[1]-h,u&4?e.max[2]:e.min[2]).sub(this.center),g=m.dot(s);f=Math.max(f,g+Math.abs(m.dot(a))/(r*l),g+Math.abs(m.dot(o))/(n*c))}return f}look(t="iso",e=!0){let n=this.center,r=new Y(...t==="top"?[0,-.02,1]:t==="front"?[0,-1,.12]:t==="face"?[.3,-1,.3]:t==="plan"?[.16,-.72,1]:[.46,-1,.6]).normalize(),s=this.far(r),a=r.clone().multiplyScalar(s).add(n);if(this.cam.near=Math.max(1,s/60),this.cam.far=s*12,this.cam.updateProjectionMatrix(),!e||matchMedia("(prefers-reduced-motion: reduce)").matches){this.cam.position.copy(a),this.o.target.copy(n),this.o.update(),this.ask();return}let o=this.cam.position.clone(),l=this.o.target.clone(),c=performance.now(),h=420,f=()=>{let u=Math.min(1,(performance.now()-c)/h),m=1-(1-u)**3;this.cam.position.lerpVectors(o,a,m),this.o.target.lerpVectors(l,n,m),this.o.update(),this.ask(),u<1&&requestAnimationFrame(f)};f()}refit(){let t=this.cam.position.clone().sub(this.o.target),e=t.length(),n=this.far(t);if(e<n*.8||e>n*2.1)this.o.target.copy(this.center),this.cam.position.copy(this.center).add(t.setLength(n));else{let r=this.center.clone().sub(this.o.target);this.o.target.add(r),this.cam.position.add(r)}this.cam.near=Math.max(1,n/60),this.cam.far=n*12,this.cam.updateProjectionMatrix(),this.o.update(),this.ask()}print(t=620){let e=this.mat.userData.u.uClip,n=this.floor.material;if(matchMedia("(prefers-reduced-motion: reduce)").matches){e.value=1e6,n.opacity=.2;return}let r=this.size[2]||1,s=this.center.z-r/2,a=this.grow={},o=0;e.value=s,n.opacity=0;let l=c=>{if(this.grow!==a)return;o=o||c;let h=Math.min(1,(c-o)/t),f=h*h*(3-2*h);e.value=h<1?s+r*f+.01:1e6,n.opacity=.2*f,this.ask(),h<1?requestAnimationFrame(l):this.grow=null};requestAnimationFrame(l)}ghostOf(t){if(this.ghost.visible=!!t,t){this.ghost.geometry.dispose();let e=new bn;e.setAttribute("position",new Sn(t.v,t.np)),t.t&&e.setIndex(new Sn(t.t,1)),this.ghost.geometry=e,this.ghost.position.set(0,0,0),this.ghost.material.opacity=t.hole?.3:.13}this.ask()}dimsOn(t){this.noDims=!t,this.measure(),this.ask()}measure(){let t=this.res&&this.res.box&&!this.noDims;if(this.dims.visible=!!t,!t){this.tags.forEach(M=>M.hidden=!0);return}let{min:e,max:n}=this.res.box,r=this.cam.position,s=this.center,a=Math.max(4,this.R*.1),o=a*.35,l=r.y<s.y?e[1]-a:n[1]+a,c=r.x>s.x?n[0]+a:e[0]-a,h=Math.sign(c-s.x),f=Math.sign(l-s.y),u=new Y(1,0,0).applyQuaternion(this.cam.quaternion),m=[[e[0],e[1]],[n[0],e[1]],[e[0],n[1]],[n[0],n[1]]].sort((M,C)=>M[0]*u.x+M[1]*u.y-(C[0]*u.x+C[1]*u.y))[0],g=m[0]+Math.sign(m[0]-s.x)*a*.7,x=m[1]+Math.sign(m[1]-s.y)*a*.7,d=[[e[0],l,0,n[0],l,0],[e[0],l-o*f,0,e[0],l+o*f,0],[n[0],l-o*f,0,n[0],l+o*f,0],[c,e[1],0,c,n[1],0],[c-o*h,e[1],0,c+o*h,e[1],0],[c-o*h,n[1],0,c+o*h,n[1],0],[g,x,e[2],g,x,n[2]],[g-o*u.x,x-o*u.y,e[2],g+o*u.x,x+o*u.y,e[2]],[g-o*u.x,x-o*u.y,n[2],g+o*u.x,x+o*u.y,n[2]]];this.dims.geometry.attributes.position.array.set(d.flat()),this.dims.geometry.attributes.position.needsUpdate=!0;let p=this.res.size;this.at=[[(e[0]+n[0])/2,l+a*.55*f,0,p[0]],[c+a*.55*h,(e[1]+n[1])/2,0,p[1]],[g+(g-s.x)*.04,x+(x-s.y)*.04,(e[2]+n[2])/2,p[2]]]}draw(){if(!this.cold&&(this.o.update(),this.measure(),this.r.render(this.s,this.cam),this.tags.length&&this.dims.visible)){let t=new Y;this.tags.forEach((e,n)=>{let r=this.at[n];t.set(r[0],r[1],r[2]).project(this.cam);let s=(t.x+1)/2*this.w,a=(1-t.y)/2*this.h;e.hidden=t.z>1||s<6||a<6||s>this.w-6||a>this.h-6,e.textContent=r[3]>=100?Math.round(r[3]):(Math.round(r[3]*10)/10).toString().replace(".",","),e.style.transform=`translate(${s.toFixed(1)}px,${a.toFixed(1)}px) translate(-50%,-50%)`})}}hit(t,e){let n=this.el.getBoundingClientRect();this.ray.setFromCamera(new te((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.cam);let r=this.ray.intersectObjects([this.model,...this.looseG.children].filter(o=>o.visible),!1);if(!r.length)return null;let s=r[0],a=s.object.userData.id;if(!a&&this.res.mesh){let{run:o,rid:l}=this.res.mesh,c=s.faceIndex*3;for(let h=0;h<l.length;h++)if(c>=o[h]&&c<o[h+1]){a=this.res.ids.get(l[h]);break}}return{id:a,p:s.point}}near(t,e,n){let r=this.hit(t,e);for(let s=0;!r&&s<8;s++)r=this.hit(t+n*Math.cos(s*.785),e+n*Math.sin(s*.785));return r}pointer(){let t=this.el,e=null,n=new Nn,r=new Y;if(this.on.keep)return;let s=(o,l)=>{let c=t.getBoundingClientRect();return this.ray.setFromCamera(new te((o-c.left)/c.width*2-1,1-(l-c.top)/c.height*2),this.cam),this.ray.ray.intersectPlane(n,r)?[r.x,r.y]:null};t.addEventListener("pointerdown",o=>{if(e||!o.isPrimary){e&&e.move&&this.on.drop&&this.on.drop(),e=null,this.o.enabled=!0;return}let l=this.near(o.clientX,o.clientY,o.pointerType==="touch"?14:3);e={x:o.clientX,y:o.clientY,h:l,t:performance.now()},l&&this.on.canDrag&&this.on.canDrag(l.id)&&(n.set(Ju,-l.p.z),e.from=s(o.clientX,o.clientY),e.from&&(this.o.enabled=!1,t.setPointerCapture(o.pointerId)))},!0),t.addEventListener("pointermove",o=>{if(!e||!e.from||!o.isPrimary)return;let l=s(o.clientX,o.clientY);l&&(!e.move&&Math.hypot(o.clientX-e.x,o.clientY-e.y)<5||(e.move||(e.move=!0,this.on.grab&&this.on.grab()),this.on.drag&&this.on.drag(l[0]-e.from[0],l[1]-e.from[1])))});let a=o=>{if(!e||!o.isPrimary)return;let l=e;if(e=null,this.o.enabled=!0,l.move){this.on.drop&&this.on.drop();return}o.type==="pointerup"&&Math.hypot(o.clientX-l.x,o.clientY-l.y)<7&&performance.now()-l.t<500&&this.on.tap&&this.on.tap(l.h?l.h.id:null)};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a)}photo(t=900,e=675,n="iso",r="#A6D9FF"){let s=document.createElement("canvas"),a=this.w,o=this.h,l=this.r.getPixelRatio(),c=[this.cam.position.clone(),this.o.target.clone()],h=this.dims.visible,f=this.ghost.visible;this.dims.visible=!1,this.ghost.visible=!1,this.noDims=!0,this.tight=!0,this.fit(t,e,1),this.look(n,!1),this.draw(),s.width=t,s.height=e;let u=s.getContext("2d");return u.fillStyle=r,u.fillRect(0,0,t,e),u.drawImage(this.el,0,0,t,e),this.tight=!1,this.noDims=!1,this.dims.visible=h,this.ghost.visible=f,this.fit(a,o,l),this.cam.position.copy(c[0]),this.o.target.copy(c[1]),this.o.update(),this.draw(),s}};var Yt=(i,t=document)=>t.querySelector(i),vn=Yt("#kon"),qs=new URL(vn.dataset.base,location.href).href,Cc=window.TU6,Qa=Cc.materials,Lc=[["\u041B\u0451\u0433\u043A\u0430\u044F",.15],["\u041E\u0431\u044B\u0447\u043D\u0430\u044F",.25],["\u041F\u0440\u043E\u0447\u043D\u0430\u044F",.5],["\u0426\u0435\u043B\u044C\u043D\u0430\u044F",1]],$s=[["#FFD028","\u0436\u0451\u043B\u0442\u044B\u0439","sky"],["#FF7A1A","\u043E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439","lilac"],["#E5342B","\u043A\u0440\u0430\u0441\u043D\u044B\u0439","lemon"],["#FF6FA8","\u0440\u043E\u0437\u043E\u0432\u044B\u0439","mint"],["#8B63E6","\u0444\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439","lemon"],["#2D6BEA","\u0441\u0438\u043D\u0438\u0439","pink"],["#19B9C6","\u0431\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439","pink"],["#35B36B","\u0437\u0435\u043B\u0451\u043D\u044B\u0439","lilac"],["#F5F5F3","\u0431\u0435\u043B\u044B\u0439","sky"],["#98A0AE","\u0441\u0435\u0440\u044B\u0439","mint"],["#2A2B33","\u0447\u0451\u0440\u043D\u044B\u0439","lemon"],["#C79A35","\u0437\u043E\u043B\u043E\u0442\u043E\u0439","lilac"]],tf=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),cr=i=>String(Math.round(i*10)/10).replace(".",","),rf=i=>Math.round(i).toString().replace(/\B(?=(\d{3})+$)/g,"\xA0")+"\xA0\u20BD",ht={objs:[],sel:null,mat:Qa[0].id,color:$s[0][0],fill:1,qty:1,own:!1,mine:!1,demo:!1,more:!1},or=[],lr=-1,Ce=null,Ke=null,Vi=()=>ht.objs.find(i=>i.id===ht.sel),Ys=()=>Qa.find(i=>i.id===ht.mat)||Qa[0],Rc=(i,t)=>{try{window.TU6_METRIKA&&window.ym(window.TU6_METRIKA,"reachGoal",i,t)}catch{}},Ku=null;function Kr(){return Ku||(Ku=Promise.all([Vf(qs,i=>Mm(i*.9)),_o("rubik",qs)]).then(()=>{Ce=new Ec(Yt("#stage"),{canDrag:i=>ht.objs.length>1&&i&&i===ht.sel,tap:i=>{i?ef(i):ht.objs.length>1&&ef(null)},grab:()=>{let i=Vi();Ce.d0=[i.x,i.y],Qr(),Ce.dimsOn(!1)},drag:(i,t)=>{let e=Vi();e.x=Math.round(Ce.d0[0]+i),e.y=Math.round(Ce.d0[1]+t),Yn(!0)},drop:()=>{Ce.dimsOn(!0),Yn(),On(),ln()}}),Mm(1),window.__kon={S:ht,st:Ce,get res(){return Ke}}}).catch(i=>{throw Ku=null,console.error(i),ur("\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.",7e3),i}))}function sf(){let i=$s.find(n=>n[0]===ht.color),t=document.body,e=Yt("meta[name=theme-color]");Ce.color(ht.color),t.className=t.className.replace(/\bt-\w+/,"t-"+i[2]),e&&(e.content=Rm())}var Rm=()=>getComputedStyle(document.body).getPropertyValue("--page").trim(),ym=i=>{let t=r=>[1,3,5].map(s=>parseInt(r.slice(s,s+2),16)),e=t(/^#[0-9a-f]{6}$/i.test(i)?i:$s[0][0]),n=r=>t(r[0]).reduce((s,a,o)=>s+(a-e[o])**2,0);return $s.slice().sort((r,s)=>n(r)-n(s))[0][0]},Mm=i=>vn.style.setProperty("--load",i);function hr(i){let t=Yt("#wait");t.hidden=!i,vn.classList.toggle("busy",!!i),i&&(Yt(".wait>span",t.parentNode).textContent=i),i||t.style.removeProperty("--k")}var Sm;function ur(i,t=3600,e,n){let r=Yt("#toast"),s=Yt("button",r),a=()=>{r.hidden=!0};Yt("span",r).textContent=i,s.hidden=!n,s.textContent=e||"",s.onclick=()=>{a(),n()},r.hidden=!1,clearTimeout(Sm),Sm=setTimeout(a,t)}var Qu=!1,bm=!1;function Yn(i){bm=i,!Qu&&(Qu=!0,requestAnimationFrame(async()=>{Qu=!1;let t=vh(ht.objs,qs);t&&await t,Pm(bm)}))}function Pm(i){if(!Ce)return;let t;try{t=bo(ht.objs,i)}catch(e){console.error(e),ur("\u0422\u0430\u043A\u0430\u044F \u0444\u043E\u0440\u043C\u0430 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442\u0441\u044F. \u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u044B.");return}Ke=t,Ce.show(t),Im(i),Ka(),LS()}function Im(i){let t=Vi();if(!t||ht.objs.length<2&&!t.hole){Ce.ghostOf(null);return}let e=null;try{if(e=_h(t,i),e)e.hole=t.hole;else{let n=(Ke.loose||[]).find(r=>r.o.id===t.id);n&&(e={v:n.w,np:3})}}catch{}Ce.ghostOf(e)}var Nc=()=>Ke&&Ke.vol?ad(Ke.vol,Ke.area,Ys(),Lc[ht.fill][1]):0,Uc=i=>i>=10?Math.round(i):Math.max(.1,Math.round(i*10)/10),Pc=()=>Uc(Nc())*Ys().price*ht.qty;function Ka(){let i=Uc(Nc()),t=Ys();Yt("#sum").textContent=Ke&&Ke.vol?rf(Pc()):"0 \u20BD",Yt("#calc").textContent=Ke&&Ke.vol?(ht.qty>1?ht.qty+" \u0448\u0442. \xD7 ":"")+cr(i)+" \u0433 \xD7 "+cr(t.price)+" \u20BD":"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435, \u0447\u0442\u043E \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C"}function LS(){let i=Yt("#note"),t="";ht.objs.length?Ke&&Ke.empty?t="\u0412\u044B\u0440\u0435\u0437 \u0441\u044A\u0435\u043B \u0432\u0441\u044E \u043C\u043E\u0434\u0435\u043B\u044C. \u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0435\u0433\u043E.":Ke&&Ke.parts>Math.max(1,ht.objs.filter(e=>Dc(e)&&!e.hole).length)+ht.objs.filter(e=>(e.t==="box"&&e.p.lid||e.t==="bolt"&&e.p.nut)&&!e.hole).length?t=Ke.parts+" "+(Ke.parts<5?"\u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0447\u0430\u0441\u0442\u0438":"\u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0447\u0430\u0441\u0442\u0435\u0439")+". \u0421\u0434\u0432\u0438\u043D\u044C\u0442\u0435 \u0438\u0445 \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E.":Ke&&Ke.size&&Math.max(...Ke.size)>220&&(t="\u041A\u0440\u0443\u043F\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0435\u043C \u0447\u0430\u0441\u0442\u044F\u043C\u0438."):t="\u0421\u0442\u043E\u043B \u043F\u0443\u0441\u0442. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435, \u0447\u0442\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C.",i.textContent=t,i.hidden=!t}var Dm=()=>JSON.stringify({objs:ht.objs,mat:ht.mat,color:ht.color,fill:ht.fill,qty:ht.qty,own:ht.own,mine:ht.mine,demo:ht.demo});function On(){let i=Dm();or[lr]!==i&&(or.splice(lr+1),or.push(i),or.length>60&&or.shift(),lr=or.length-1,of(),Nm())}function af(i){if(lr+i<0||lr+i>=or.length)return;lr+=i;let t=JSON.parse(or[lr]);Object.assign(ht,t),Vi()||(ht.sel=ht.objs.length?ht.objs[ht.objs.length-1].id:null),sf(),Yn(),ln(),of(),setTimeout(()=>ht.objs.length&&Ce.refit(),60),Nm()}function of(){Yt("#undo").disabled=lr<=0,Yt("#redo").disabled=lr>=or.length-1}var wm=null,Lm=()=>wm||(wm=new Promise((i,t)=>{let e=indexedDB.open("tu6",1);e.onupgradeneeded=()=>e.result.createObjectStore("b"),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})),lf=async(i,t)=>{try{(await Lm()).transaction("b","readwrite").objectStore("b").put(t,i)}catch{}},NS=async i=>{try{let t=await Lm();return await new Promise(e=>{let n=t.transaction("b").objectStore("b").get(i);n.onsuccess=()=>e(n.result),n.onerror=()=>e(null)})}catch{return null}},Tm;function Nm(){clearTimeout(Tm),Tm=setTimeout(()=>{try{ht.objs.length&&!ht.demo?localStorage.setItem("tu6-model",JSON.stringify({t:Date.now(),s:Dm()})):localStorage.removeItem("tu6-model")}catch{}},250)}async function US(){let i=location.hash.match(/^#m=(.+)/);if(i){let n=cd(i[1]);if(n&&n.objs.length)return history.replaceState(null,"",location.pathname),await Kr(),Object.assign(ht,{objs:n.objs,mat:Qa.some(r=>r.id===n.mat)?n.mat:ht.mat,color:ym(n.color),fill:Lc[n.fill]?n.fill:1,qty:n.qty||1,sel:n.objs[0].id,own:!0,mine:!0}),await Ic(!0),!0}let t=null;try{t=JSON.parse(localStorage.getItem("tu6-model"))}catch{}if(!t||Date.now()-t.t>864e5*3)return!1;let e=JSON.parse(t.s);if(!e.objs.length)return!1;await Kr();for(let n of e.objs)if(n.src){let r=await NS(n.src);if(!r){e.objs=e.objs.filter(s=>s!==n);continue}if(r.pos){let s=xh(r.name,r.pos),a=_i.get(s.src);_i.set(n.src,a)}else _i.set(n.src,r)}return e.objs.length?(Object.assign(ht,{own:!0,mine:!0},e),ht.color=ym(ht.color),ht.sel=ht.objs[ht.objs.length-1].id,await Ic(!1),!0):!1}var FS=["ready","own"],cf=matchMedia("(min-width:860px)");function es(i){vn.dataset.tab=i,vn.dataset[FS.includes(i)?"pick":"set"]=i,Fc()}function Fc(){let i=vn.dataset,t=ht.objs.length===1&&!ht.objs[0].hole?ht.objs[0].t:"";vn.querySelectorAll("[role=tab]").forEach(e=>e.setAttribute("aria-selected",cf.matches?e.dataset.tab===i.pick||e.dataset.tab===i.set:e.dataset.tab===i.tab)),vn.querySelectorAll(".menu [data-add]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.add===t))}cf.addEventListener("change",()=>{Fc(),ln()});vn.querySelectorAll(".menu").forEach(i=>i.addEventListener("wheel",t=>{i.scrollWidth>i.clientWidth+4&&Math.abs(t.deltaY)>Math.abs(t.deltaX)&&(i.scrollLeft+=t.deltaY,t.preventDefault())},{passive:!1}));var Qr=()=>{ht.own=!0,ht.demo=!1},Am=!1;async function Ic(i){let t=vh(ht.objs,qs);t&&await t,sf(),Pm(),Ce.look(Oc(),!1),i&&Ce.print(),On(),ln(),of(),hr(),Ce.cold&&await Ce.warm(),vn.classList.add("live"),vn.classList.remove("saved"),Am||(Am=!0,vn.querySelectorAll(".pick img[loading=lazy]").forEach(e=>{new Image().src=e.src}))}var Dc=i=>i.t==="photo"||i.t==="file"||Gn[i.t]&&Gn[i.t].g==="part",hf=i=>{try{return _h(i,!0)}catch{return null}},Oc=()=>ht.objs.length===1&&ht.objs[0].t==="photo"&&{figure:"face",relief:"plan"}[ht.objs[0].p.mode]||"iso";function Em(i,t){let e=null;try{e=bo(t,!0).box}catch{}if(!e)return;let n=Dc(i)&&hf(i);i.y=Math.round((e.min[1]+e.max[1])/2),n?i.x=Math.round(e.max[0]+8-n.min[0]):(i.x=Math.round((e.min[0]+e.max[0])/2),i.z=Math.round(e.max[2]*10)/10)}async function Bc(i){let t=ht.objs,e=ht.own&&t.length>0,n=t.length>0&&!ht.demo&&!Dc(i)&&(ht.own||t.every(r=>!Dc(r)));n?Em(i,t):!ht.mine&&So[i.t]&&(ht.color=So[i.t]),ht.objs=n?[...t,i]:[i],ht.sel=i.id,ht.more=!1,ht.demo=!1,ht.own=n||!!i.src||!!i.pts,await Ic(!n),n?(Ce.refit(),ur(`\u0414\u043E\u0431\u0430\u0432\u0438\u043B\u0438 \u043A \u043C\u043E\u0434\u0435\u043B\u0438. \u0424\u043E\u0440\u043C\u0443 \u043C\u043E\u0436\u043D\u043E \u0434\u0432\u0438\u0433\u0430\u0442\u044C ${cf.matches?"\u043C\u044B\u0448\u043A\u043E\u0439":"\u043F\u0430\u043B\u044C\u0446\u0435\u043C"}.`,3200)):e&&ur("\u041F\u0440\u0435\u0436\u043D\u044E\u044E \u043C\u043E\u0434\u0435\u043B\u044C \u0443\u0431\u0440\u0430\u043B\u0438",6e3,"\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u0431\u0435",()=>{ht.objs[0]===i&&(i.x=i.y=i.z=0,Em(i,t),ht.objs=[...t,i],Qr(),Yn(),On(),ln(),setTimeout(()=>{Ce.refit(),Ce.look("iso")},60))}),Rc("kon_add",{shape:i.t})}async function uf(){ht.objs=[Or(vn.dataset.start)],ht.sel=ht.objs[0].id,ht.color=So[ht.objs[0].t]||ht.color,ht.own=ht.mine=!1,ht.demo=!0,ln(),await Kr(),await Ic(!1)}async function Um(){Ce||hr("\u0413\u043E\u0442\u043E\u0432\u0438\u043C \u0441\u0442\u043E\u043B"),await Kr()}async function Fm(i){try{await Um(),await Bc(Or(i))}catch(t){console.error(t),hr()}}async function ff(i){if(!i)return;if(/\.(stl|obj|3mf)$/i.test(i.name))return zc(i);let t=Yt("#wait");hr("\u041E\u0442\u0434\u0435\u043B\u044F\u0435\u043C \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u043E\u0442 \u0444\u043E\u043D\u0430");let e=null;try{e=URL.createObjectURL(i),Yt("#shot").src=e,Yt("#shot").hidden=!1;let n=Kr(),r=await md(i,qs,o=>t.style.setProperty("--k",o));await n;let s="p"+Math.random().toString(36).slice(2,8),a=Or("photo",{mode:"figure",...ph("figure")});a.src=s,a.name="\u0424\u043E\u0442\u043E",_i.set(s,r),lf(s,r),await Bc(a),es("size"),ln(),r.poor&&ur("\u0424\u043E\u043D \u0441\u043B\u043E\u0436\u043D\u044B\u0439. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043A\u043E\u043D\u0442\u0443\u0440 \u0438 \u043F\u043E\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0435\u0433\u043E \u043A\u0438\u0441\u0442\u044C\u044E.",6e3)}catch(n){console.error(n),hr(),ur("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u043E\u0442\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 JPG \u0438\u043B\u0438 PNG.",5e3),ht.objs.length||uf()}finally{Yt("#shot").hidden=!0,e&&URL.revokeObjectURL(e)}}async function zc(i){if(i){if(/^image\//.test(i.type)||/\.(jpe?g|png|webp|heic)$/i.test(i.name))return ff(i);if(!/\.(stl|obj|3mf)$/i.test(i.name)){ur("\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C STL, OBJ \u0438 3MF. \u0414\u0440\u0443\u0433\u043E\u0439 \u0444\u0430\u0439\u043B \u043F\u0440\u0438\u0448\u043B\u0438\u0442\u0435 \u0432 Telegram, \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0435\u043C \u0441\u0430\u043C\u0438.",7e3);return}hr("\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u0444\u0430\u0439\u043B");try{let[t]=await Promise.all([gd(i),Kr()]);await new Promise(n=>setTimeout(n,30));let e=xh(i.name,t);t.length<9e6&&lf(e.src,{name:i.name,pos:t}),await Bc(e),es("size"),ln()}catch(t){console.error(t),hr(),ur("\u0424\u0430\u0439\u043B \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u043B\u0441\u044F. \u041F\u0440\u0438\u0448\u043B\u0438\u0442\u0435 \u0435\u0433\u043E \u0432 Telegram, \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0435\u043C \u0441\u0430\u043C\u0438.",6e3),ht.objs.length||uf()}}}function Cm(i,t,e,n="p"){if(i.type==="text")return`<label class="f f--t"><span>${i.n}</span><input type="text" data-k="${i.k}" value="${tf(t)}" maxlength="${i.max}" autocomplete="off" enterkeyhint="done"></label>`;if(i.type==="bool")return`<label class="f f--b"><span>${i.n}</span><input type="checkbox" role="switch" data-k="${i.k}"${t?" checked":""}></label>`;if(i.type==="sel")return`<div class="f f--s"><span>${i.n}</span><div class="seg" role="radiogroup" aria-label="${i.n}">${i.o.map(([s,a])=>`<button type="button" role="radio" aria-checked="${s===t}" data-k="${i.k}" data-v="${s}">${a}</button>`).join("")}</div></div>`;let r=(Math.min(i.max,Math.max(i.min,t))-i.min)/(i.max-i.min)*100;return`<div class="f"><span id="l${e}">${i.n}</span><input type="range" aria-labelledby="l${e}" data-h="${n}" data-k="${i.k}" min="${i.min}" max="${i.max}" step="${i.step}" value="${t}" style="--p:${r}%"><span class="v"><input type="text" inputmode="decimal" aria-labelledby="l${e}" data-h="${n}" data-n="${i.k}" value="${cr(t)}" data-min="${i.min}" data-max="${i.max}"><i>${i.u||""}</i></span></div>`}var OS=[{k:"x",n:"\u0412\u043B\u0435\u0432\u043E, \u0432\u043F\u0440\u0430\u0432\u043E",min:-150,max:150,step:1,u:"\u043C\u043C"},{k:"y",n:"\u0411\u043B\u0438\u0436\u0435, \u0434\u0430\u043B\u044C\u0448\u0435",min:-150,max:150,step:1,u:"\u043C\u043C"},{k:"z",n:"\u0412\u044B\u0448\u0435, \u043D\u0438\u0436\u0435",min:-100,max:250,step:.5,u:"\u043C\u043C"}],Ja=[{k:"rz",n:"\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C",min:-180,max:180,step:5,u:"\xB0"},{k:"rx",n:"\u041D\u0430\u043A\u043B\u043E\u043D\u0438\u0442\u044C",min:-180,max:180,step:5,u:"\xB0"},{k:"ry",n:"\u041D\u0430 \u0431\u043E\u043A",min:-180,max:180,step:5,u:"\xB0"},{k:"k",n:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431",min:10,max:400,step:1,u:"%"}],BS=i=>i.t==="photo"?ca[i.p.mode]:i.t==="file"?[]:Gn[i.t].p;function ln(){let i=Yt("#body"),t=Vi(),e="",n="";if(Fc(),vn.dataset.set==="size")if(ht.objs.length>1&&(n+=`<div class="chips">${ht.objs.map(l=>`<button type="button" data-pick="${l.id}" aria-pressed="${l.id===ht.sel}"${l.hole?' class="hole"':""}>${tf(l.hole?"\u0412\u044B\u0440\u0435\u0437":gh(l))}</button>`).join("")}</div>`),!t)n+=`<p class="tip">${ht.objs.length?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0444\u043E\u0440\u043C\u0443, \u0447\u0442\u043E\u0431\u044B \u0435\u0451 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C.":"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435, \u0447\u0442\u043E \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C."}</p>`;else{t.t==="photo"&&(n+=`<div class="ph"><button type="button" class="ph__pic" id="fix"><img alt="" src="${_i.get(t.src).pic}"><span>\u041F\u043E\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043A\u043E\u043D\u0442\u0443\u0440</span></button><div class="seg seg--2">${id.map(([u,m])=>`<button type="button" aria-checked="${u===t.p.mode}" role="radio" data-mode="${u}">${m}</button>`).join("")}</div></div>`),t.t==="photo"&&t.p.mode==="figure"&&(e='<p class="tip">\u042D\u0442\u043E \u043D\u0430\u0431\u0440\u043E\u0441\u043E\u043A \u043F\u043E \u043A\u043E\u043D\u0442\u0443\u0440\u0443. \u0422\u043E\u0447\u043D\u0443\u044E \u043A\u043E\u043F\u0438\u044E \u043F\u043E \u0444\u043E\u0442\u043E \u0441\u043C\u043E\u0434\u0435\u043B\u0438\u0440\u0443\u0435\u043C \u0441\u0430\u043C\u0438.</p>');let l=BS(t),c=t.t==="file"?[Ja[3],Ja[0],Ja[1]]:l;n+=c.map((u,m)=>Cm(u,t.t==="file"?t[u.k]:t.p[u.k],"p"+m,t.t==="file"?"o":"p")).join(""),ht.objs.length>1&&(n+=`<label class="f f--b"><span>\u0412\u044B\u0440\u0435\u0437: \u0432\u044B\u0447\u0435\u0441\u0442\u044C \u0438\u0437 \u043C\u043E\u0434\u0435\u043B\u0438</span><input type="checkbox" role="switch" id="hole"${t.hole?" checked":""}></label>`);let h=ht.objs.length>1?OS:[],f=[...h,...t.t==="file"?[Ja[2]]:Ja];n+=`<details class="more-p"${ht.more?" open":""}><summary>${ht.objs.length>1?"\u041C\u0435\u0441\u0442\u043E \u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442":"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0438 \u043C\u0430\u0441\u0448\u0442\u0430\u0431"}</summary>${f.map((u,m)=>Cm(u,t[u.k],"m"+m,"o")).join("")}</details>`,n+=e+`<div class="acts"><button type="button" id="copy">\u041A\u043E\u043F\u0438\u044F</button><button type="button" id="del">\u0423\u0434\u0430\u043B\u0438\u0442\u044C</button>${ht.objs.length>1?'<button type="button" id="clear">\u0423\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0451</button>':""}</div>`}else{let l=Ys();n+=`<div class="cols" role="group" aria-label="\u0426\u0432\u0435\u0442">${$s.map(([c,h])=>`<button type="button" data-color="${c}" aria-label="${h}" aria-pressed="${c===ht.color}" style="--c:${c}"></button>`).join("")}</div>
     <div class="mats" role="radiogroup" aria-label="\u041F\u043B\u0430\u0441\u0442\u0438\u043A">${Qa.map(c=>`<button type="button" role="radio" aria-checked="${c.id===l.id}" data-mat="${c.id}"><b>${c.name}</b><span>${cr(c.price)} \u20BD/\u0433</span></button>`).join("")}</div><p class="tip">${tf(l.use)}</p>
     ${l.solid?"":`<div class="f f--s"><span>\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C</span><div class="seg">${Lc.map(([c],h)=>`<button type="button" role="radio" aria-checked="${h===ht.fill}" data-fill="${h}">${c}</button>`).join("")}</div></div>`}
     <div class="f f--q"><span>\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E</span><div class="qty"><button type="button" data-q="-1" aria-label="\u041C\u0435\u043D\u044C\u0448\u0435">\u2212</button><input type="text" inputmode="numeric" id="qty" value="${ht.qty}" aria-label="\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E"><button type="button" data-q="1" aria-label="\u0411\u043E\u043B\u044C\u0448\u0435">+</button></div></div>`}let r=Yt(".cols",i),s=r?r.scrollLeft:0;i.innerHTML=n;let a=Yt(".cols",i),o=a&&Yt("[aria-pressed=true]",a);a&&(a.scrollLeft=r?s:o?o.offsetLeft-a.clientWidth/2+20:0)}function ef(i){ht.sel=i,i&&es("size"),ln(),Im(),Ce.ask()}function nf(i,t,e,n){let r=Vi();if(!r||!Number.isFinite(e))return;Qr(),(i==="o"?r:r.p)[t]=e;let s=Yt(`[data-h="${i}"][data-k="${t}"]`,ts),a=Yt(`[data-h="${i}"][data-n="${t}"]`,ts);s&&s!==n&&(s.value=e),s&&s.style.setProperty("--p",(Math.min(+s.max,Math.max(+s.min,e))-s.min)/(s.max-s.min)*100+"%"),a&&a!==n&&(a.value=cr(e)),Yn(!0)}var ts=Yt("#body");ts.addEventListener("input",i=>{let t=i.target;if(t.type==="range")nf(t.dataset.h,t.dataset.k,+t.value,t);else if(t.dataset.n){let e=parseFloat(t.value.replace(",","."));e>=+t.dataset.min&&e<=+t.dataset.max*2&&nf(t.dataset.h,t.dataset.n,e,t)}else t.type==="text"&&t.dataset.k&&(Qr(),Vi().p[t.dataset.k]=t.value,Yn())});ts.addEventListener("change",i=>{let t=i.target,e=Vi();if(t.id==="qty"){ht.qty=Math.max(1,Math.min(999,parseInt(t.value,10)||1)),t.value=ht.qty,Ka(),On();return}if(e){if(Qr(),t.id==="hole"){e.hole=t.checked,e.hole&&zS(e),Yn(),On(),ln();return}if(t.type==="checkbox")e.p[t.dataset.k]=t.checked,Yn();else if(t.dataset.n){let n=parseFloat(t.value.replace(",","."));Number.isFinite(n)||(n=(t.dataset.h==="o"?e:e.p)[t.dataset.n]),n=Math.max(+t.dataset.min,Math.min(+t.dataset.max*2,n)),nf(t.dataset.h,t.dataset.n,n),t.value=cr(n)}Yn(),setTimeout(()=>{On(),Ce.refit()},60)}});function zS(i){let t=ht.objs.filter(r=>r!==i&&!r.hole),e;try{e=bo(t,!0)}catch{return}if(!e.box)return;let n=e.box.max[2];if("h"in i.p&&!i.rx&&!i.ry&&i.t!=="photo")i.p.h=Math.ceil(n+2),i.z=-1;else{let r=hf(i);r&&(i.z=Math.round((i.z-(r.max[2]-r.min[2])/2)*10)/10)}}ts.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=Vi(),n=t.dataset;if(n.pick)return ef(n.pick);if(t.id==="del"||t.id==="clear"){ht.objs=t.id==="del"?ht.objs.filter(r=>r!==e):[],ht.sel=ht.objs.length?ht.objs[ht.objs.length-1].id:null,ht.demo=!1,ht.objs.length||(ht.own=!1,es("ready")),Yn(),On(),ln(),ht.objs.length&&setTimeout(()=>Ce.refit(),60);return}if(t.id==="copy"){let r=JSON.parse(JSON.stringify(e));r.id="c"+Math.random().toString(36).slice(2,7);let s=hf(e);r.x+=s?Math.round(s.max[0]-s.min[0]+5):20,ht.objs=[...ht.objs,r],ht.sel=r.id,Qr(),Yn(),On(),ln(),setTimeout(()=>Ce.refit(),80);return}if(t.id==="fix")return kS(e);if(n.mode){e.p={mode:n.mode,...ph(n.mode),w:Math.max(ca[n.mode][0].min,Math.min(ca[n.mode][0].max,e.p.w))},e.rx=e.ry=e.rz=0,Yn(),On(),ln(),requestAnimationFrame(()=>requestAnimationFrame(()=>{Ce.look(Oc(),!1),Ce.print()}));return}if(n.v!==void 0&&n.k){Qr(),e.p[n.k]=n.v,Yn(),On(),ln();return}n.mat&&(ht.mat=n.mat,Ka(),On(),ln()),n.color&&(ht.color=n.color,ht.mine=!0,sf(),On(),ln()),n.fill&&(ht.fill=+n.fill,Ka(),On(),ln()),n.q&&(ht.qty=Math.max(1,Math.min(999,ht.qty+ +n.q)),Ka(),On(),Yt("#qty").value=ht.qty)});ts.addEventListener("toggle",i=>{i.target.classList.contains("more-p")&&(ht.more=i.target.open)},!0);vn.addEventListener("click",i=>{let t=i.target.closest("[data-tab],[data-add],[data-view]");if(t)if(t.dataset.tab)es(t.dataset.tab),ln(),ts.scrollTop=0;else if(t.dataset.view)Ce&&Ce.look(Oc());else{let e=t.dataset.add;e==="photo"?(Yt("#inPhoto").click(),pd(qs)):e==="file"?Yt("#inFile").click():e==="draw"?Bm():e==="idea"?zm():Fm(e)}});Yt("#inPhoto").onchange=i=>{let t=i.target.files[0];i.target.value="",ff(t)};Yt("#inFile").onchange=i=>{let t=i.target.files[0];i.target.value="",zc(t)};Yt("#undo").onclick=()=>af(-1);Yt("#redo").onclick=()=>af(1);addEventListener("dragover",i=>i.preventDefault());addEventListener("drop",i=>{i.preventDefault();let t=i.dataTransfer&&i.dataTransfer.files[0];t&&zc(t)});addEventListener("keydown",i=>{if(!(!Ce||document.querySelector("dialog[open]")||/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=="range")){if((i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="z")i.preventDefault(),af(i.shiftKey?1:-1);else if((i.key==="Delete"||i.key==="Backspace")&&Vi()){i.preventDefault(),vn.dataset.set!=="size"&&(es("size"),ln());let t=Yt("#del");t&&t.click()}}});function Om(i,t,e){let n=!1,r=s=>{let a=t.getBoundingClientRect();return[(s.clientX-a.left)/a.width,(s.clientY-a.top)/a.height]};t.onpointerdown=s=>{n=!0,t.setPointerCapture(s.pointerId),e("down",r(s))},t.onpointermove=s=>{if(n)for(let a of s.getCoalescedEvents?s.getCoalescedEvents():[s])e("move",r(a))},t.onpointerup=t.onpointercancel=()=>{n&&(n=!1,e("up"))}}function Bm(){let i=Yt("#draw"),t=Yt("canvas",i),e=t.getContext("2d"),n=640;t.width=t.height=n;let r=[],s=!1;Yt("#drawOk").disabled=!0;let a=()=>{e.clearRect(0,0,n,n),!(r.length<2)&&(e.beginPath(),r.forEach((o,l)=>e[l?"lineTo":"moveTo"](o[0]*n,o[1]*n)),s&&(e.closePath(),e.fillStyle=ht.color+"40",e.fill()),e.lineWidth=9,e.lineCap=e.lineJoin="round",e.strokeStyle=ht.color==="#F5F5F3"?"#98A0AE":ht.color,e.stroke())};Om(i,t,(o,l)=>{if(o==="down")r=[l],s=!1;else if(o==="move"){let c=r[r.length-1];Math.hypot(l[0]-c[0],l[1]-c[1])>.008&&r.push(l)}else s=r.length>5,Yt("#drawOk").disabled=!s;a()}),a(),Kr(),Yt("#drawNo").onclick=()=>{r=[],s=!1,Yt("#drawOk").disabled=!0,a()},Yt("#drawOk").onclick=async()=>{let o=r;for(let c=0;c<3;c++)o=o.map((h,f)=>{let u=o[(f+o.length-1)%o.length],m=o[(f+1)%o.length];return[(u[0]+2*h[0]+m[0])/4,(u[1]+2*h[1]+m[1])/4]});i.close();try{await Um()}catch{hr();return}let l=Or("draw");l.pts=o.map(c=>[Math.round(c[0]*1e3),Math.round((1-c[1])*1e3)]),await Bc(l),es("size"),ln()},i.showModal()}function kS(i){let t=Yt("#brush"),e=Yt("canvas",t),n=e.getContext("2d"),r=_i.get(i.src),s=r.w,a=r.h,o=Float32Array.from(r.mask),l=new Image;e.width=s,e.height=a,e.style.aspectRatio=s+"/"+a;let c=1,h=null,f=n.createImageData(s,a),u=Yt("#brushSize"),m=()=>{n.drawImage(l,0,0,s,a);let x=n.getImageData(0,0,s,a),d=x.data;for(let p=0;p<o.length;p++){let M=o[p],C=M>.5&&(o[p-1]<=.5||o[p+1]<=.5||o[p-s]<=.5||o[p+s]<=.5);for(let E=0;E<3;E++)d[p*4+E]=C?[255,45,120][E]:d[p*4+E]*(.28+.72*M)+244*(1-M)*.72}n.putImageData(x,0,0)},g=(x,d)=>{let p=+u.value/100*Math.max(s,a)/2;for(let M=Math.max(0,Math.floor(d-p));M<Math.min(a,d+p);M++)for(let C=Math.max(0,Math.floor(x-p));C<Math.min(s,x+p);C++){let E=Math.hypot(C-x,M-d);if(E<p){let D=Math.min(1,(p-E)/1.5),T=M*s+C;o[T]=c?Math.max(o[T],D):Math.min(o[T],1-D)}}};Om(t,e,(x,d)=>{if(x==="up"){h=null;return}let p=[d[0]*s,d[1]*a];if(x==="down"||!h)g(...p);else{let M=Math.ceil(Math.hypot(p[0]-h[0],p[1]-h[1])/2);for(let C=1;C<=M;C++)g(h[0]+(p[0]-h[0])*C/M,h[1]+(p[1]-h[1])*C/M)}h=p,m()}),t.querySelectorAll("[data-br]").forEach(x=>{x.onclick=()=>{c=+x.dataset.br,t.querySelectorAll("[data-br]").forEach(d=>d.setAttribute("aria-checked",d===x))},x.setAttribute("aria-checked",x.dataset.br==="1")}),Yt("#brushAll").onclick=()=>{let x=o.every(d=>d>.5);o.set(x?r.mask:new Float32Array(o.length).fill(1)),m()},Yt("#brushOk").onclick=()=>{let x="p"+Math.random().toString(36).slice(2,8),d={...r,mask:Float32Array.from(Mh(o,s,a)),puff:null,pre:null};_i.set(x,d),lf(x,d),i.src=x,t.close(),Yn(),On(),ln()},l.onload=()=>{m()},l.src=r.pic,t.showModal()}function zm(){let i=Yt("#idea"),t=Yt("#ideaText"),e=Yt("#ideaTg"),n=()=>{let r=t.value.trim();e.href=Cc.tg+"?text="+encodeURIComponent("\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0425\u043E\u0447\u0443 \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0441\u0432\u043E\u044E \u0432\u0435\u0449\u044C."+(r?`
`+r:""))};t.oninput=n,n(),e.onclick=()=>{Rc("kon_idea"),i.close()},i.showModal()}function VS(){let i=Ys(),t=Ke.size.map(o=>cr(o>=20?Math.round(o):o)),e=ht.objs.some(o=>o.src),n=[...new Set(ht.objs.filter(o=>!o.hole).map(gh))].slice(0,4).join(", "),r=ht.objs.map(o=>o.p&&o.p.s).filter(Boolean).slice(0,4),s=e?"":location.origin+location.pathname+"#m="+ld(ht),a=["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0425\u043E\u0447\u0443 \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u044C \u0438\u0437 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440\u0430.",`\u0427\u0442\u043E: ${n}${r.length?", \u043D\u0430\u0434\u043F\u0438\u0441\u044C \xAB"+r.join("\xBB, \xAB")+"\xBB":""}`,`\u0420\u0430\u0437\u043C\u0435\u0440: ${t.join(" \xD7 ")} \u043C\u043C`,`\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B: ${i.name}, \u0446\u0432\u0435\u0442 ${$s.find(o=>o[0]===ht.color)[1]}${i.solid?"":", \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C "+Lc[ht.fill][0].toLowerCase()}`,`\u0412\u0435\u0441: ${cr(Uc(Nc()))} \u0433, \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E: ${ht.qty}`,`\u0420\u0430\u0441\u0447\u0451\u0442: \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E ${rf(Pc())}`];return s&&s.length<2600&&a.push("\u041C\u043E\u0434\u0435\u043B\u044C: "+s),{text:a.join(`
`),own:e,z:t,names:n,link:s}}function km(){if(!Ke||!Ke.vol)return;let i=Yt("#send"),t=VS(),e=Ys(),n=Ce.photo(840,560,Oc(),Rm());Yt("#sendPic").src=n.toDataURL("image/jpeg",.9),Yt("#sendSum").textContent=rf(Pc()),Yt("#sendInfo").textContent=`${t.names}, ${t.z.join(" \xD7 ")} \u043C\u043C, ${e.name}, ${cr(Uc(Nc()))} \u0433${ht.qty>1?" \xD7 "+ht.qty+" \u0448\u0442.":""}`,Yt("#sendTg").href=Cc.tg+"?text="+encodeURIComponent(t.text),Yt("#sendOwn").hidden=!t.own;let r=Yt("#sendWa");r&&(r.href="https://wa.me/"+Cc.whatsapp+"?text="+encodeURIComponent(t.text)),Yt("#sendTg").onclick=()=>Rc("kon_tg",{sum:Math.round(Pc())}),Yt("#sendCopy").onclick=async s=>{try{await navigator.clipboard.writeText(t.text),s.target.textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E",setTimeout(()=>s.target.textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",1800)}catch{ur("\u041D\u0435 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043B\u043E\u0441\u044C")}},Yt("#sendStl").onclick=()=>{let s=document.createElement("a"),a=URL.createObjectURL(od(Ke));s.href=a,s.download="tu6-model.stl",document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(a),9e3),Rc("kon_stl")},i.showModal()}Yt("#order").onclick=km;document.querySelectorAll("dialog").forEach(i=>i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-close]"))&&i.close()}));removeEventListener("click",window.__early);vn.classList.add("ready");Fc();function GS(){vn.querySelectorAll("[aria-busy]").forEach(s=>s.removeAttribute("aria-busy"));let i=Yt("#inPhoto"),t=Yt("#inFile"),e=i.files[0],n=t.files[0],r=window.__want||new URLSearchParams(location.search).get("add");if(i.value=t.value="",location.search&&history.replaceState(null,"",location.pathname),e)ff(e);else if(n)zc(n);else if(r&&Gn[r]&&r!=="draw")Fm(r);else return r||"";return!0}US().catch(i=>(console.error(i),!1)).then(async i=>{let t=GS();t!==!0&&(i||await uf(),t==="draw"?Bm():t==="idea"?zm():t==="order"&&km())}).catch(()=>hr());
