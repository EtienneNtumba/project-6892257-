import pickle, numpy as np, pandas as pd, geopandas as gpd, warnings; warnings.filterwarnings('ignore')
from shapely.geometry import Point, LineString, box
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib.lines import Line2D
from matplotlib.patches import Rectangle, FancyArrow
from matplotlib import font_manager as fm
for w in (400,600): fm.fontManager.addfont(f'data/plex{w}.ttf')
plt.rcParams['font.family']='IBM Plex Sans'
R=pickle.load(open('out/resultats.pkl','rb'))
dist=R['dist']; coords=R['coords'].dropna(subset=['latitude_retenue']); labpos=R['labpos']
CRS='+proj=tmerc +lat_0=0 +lon_0=30.2 +k=0.9996 +x_0=500000 +y_0=0 +datum=WGS84 +units=m +no_defs'
ext=box(29.75,1.02,31.05,2.28)
ne=lambda f: gpd.read_file(f'data/naturalearth/{f}.geojson',bbox=(28,0,33,4))
countries=ne('ne_10m_admin_0_countries'); lakes=ne('ne_10m_lakes'); rivers=ne('ne_10m_rivers_lake_centerlines'); roads=ne('ne_10m_roads'); towns=ne('ne_10m_populated_places')
# sites aggregated
tot=dist.groupby('Site (référentiel)')['Échantillons'].sum()
prim=dist[~((dist.Zone=='Tchomia')&(dist.Laboratoire=='LPSP'))].sort_values('Échantillons',ascending=False).drop_duplicates('Site (référentiel)')
prim=prim.assign(n=prim['Site (référentiel)'].map(tot))
sites=gpd.GeoDataFrame(prim.rename(columns={'Site (référentiel)':'site','Prél. – dépôt méd. (h)':'delai_med_h','Distance à vol d\'oiseau (km)':'distance_km','Attente au site méd. (h)':'attente_med_h','Transport méd. (h)':'transport_med_h','Pris en charge le jour même':'meme_jour','Laboratoire':'labo','Zone':'zone'})[['site','zone','labo','n','delai_med_h','attente_med_h','transport_med_h','distance_km','meme_jour','lat','lon']],geometry=gpd.points_from_xy(prim.lon,prim.lat),crs=4326)
LABN={'LPSP':'LPSP (Bunia)','LABO KASENYI':'Labo Kasenyi','LABO':'Labo Mongbwalu*'}
labs=gpd.GeoDataFrame({'labo':list(labpos),'nom':[LABN[k] for k in labpos]},geometry=[Point(lo,la) for la,lo in labpos.values()],crs=4326)
links=gpd.GeoDataFrame(sites[['site','labo','n','delai_med_h','distance_km']].copy(),geometry=[LineString([(r.lon,r.lat),(labpos[r.labo][1],labpos[r.labo][0])]) for r in sites.itertuples()],crs=4326)
fac=gpd.GeoDataFrame(coords[~coords.site.isin(sites.site)][['zone_sante','site','type','fiabilite']],geometry=gpd.points_from_xy(coords[~coords.site.isin(sites.site)].longitude_retenue,coords[~coords.site.isin(sites.site)].latitude_retenue),crs=4326)
zc=coords.groupby('zone_sante')[['latitude_retenue','longitude_retenue']].mean()
# export GeoPackage for QGIS / ArcGIS
gpk='sortie/carte_ituri/ituri_transport_echantillons.gpkg'
import os; os.makedirs('/mnt/user-data/outputs/carte_ituri',exist_ok=True)
if os.path.exists(gpk): os.remove(gpk)
for n_,g in [('sites_prelevement',sites.drop(columns=['lat','lon'])),('laboratoires',labs),('liaisons_site_labo',links),('autres_structures',fac)]: g.to_file(gpk,layer=n_,driver='GPKG')
P=lambda g: g.to_crs(CRS)
E=gpd.GeoSeries([ext],crs=4326).to_crs(CRS).total_bounds
col=lambda v: '#9AA3AE' if v!=v else '#1F6FB2' if v<=2 else '#E08E1B' if v<=4 else '#B42318'
sz=lambda n: np.clip(np.sqrt(n)*34,28,1100)
for lg in ('fr','en'):
    L=dict(fr=dict(t='Transport des échantillons MVB en Ituri : sites, laboratoires et délais',st='Délai médian prélèvement – dépôt au laboratoire par site, 24 août – 19 septembre 2026',
        l1='2 h ou moins',l2='2 à 4 h',l3='plus de 4 h',lh='Délai médian prélèvement – dépôt',ln='Nombre d\'échantillons',lab='Laboratoire (position provisoire)',fac='Autre structure du référentiel',road='Route principale',riv='Cours d\'eau',link='Liaison site – labo (vol d\'oiseau)',bor='Frontière internationale',
        src='Sources : base de suivi des échantillons MVE (FHI 360), référentiel des coordonnées Ituri ; fonds : Natural Earth. Projection : Mercator transverse (méridien 30,2° E), WGS 84.',
        warn='Positions non relevées sur le terrain ; laboratoires placés provisoirement (* « LABO » supposé être Mongbwalu). Limites des zones de santé non disponibles : noms placés au centre des structures. Document interne – ne pas diffuser.',
        ins='Zoom : Bunia',loc='Localisation',zs='ZS ',ug='OUGANDA',drc='RD CONGO',lake='Lac Albert'),
      en=dict(t='BVD sample transport in Ituri: sites, laboratories and delays',st='Median collection – laboratory drop-off delay by site, 24 August – 19 September 2026',
        l1='2 h or less',l2='2 to 4 h',l3='more than 4 h',lh='Median collection – drop-off delay',ln='Number of samples',lab='Laboratory (provisional position)',fac='Other facility in the registry',road='Main road',riv='River',link='Site – lab link (straight line)',bor='International border',
        src='Sources: BVD sample tracking database (FHI 360), Ituri facility registry; base data: Natural Earth. Projection: Transverse Mercator (central meridian 30.2° E), WGS 84.',
        warn='Positions not surveyed in the field; laboratories placed provisionally (* “LABO” assumed to be Mongbwalu). Health zone boundaries not available: names placed at the centre of facilities. Internal document – do not distribute.',
        ins='Zoom: Bunia',loc='Location',zs='HZ ',ug='UGANDA',drc='DR CONGO',lake='Lake Albert'))[lg]
    fig=plt.figure(figsize=(16.5,11.7))  # A3 landscape
    ax=fig.add_axes([0.035,0.10,0.60,0.80]); ax.set_facecolor('#F4F1EA')
    drc=P(countries[countries.ADM0_A3=='COD']); oth=P(countries[countries.ADM0_A3!='COD'])
    oth.plot(ax=ax,color='#E4E6E8',edgecolor='none'); drc.plot(ax=ax,color='#F4F1EA',edgecolor='none')
    P(lakes).plot(ax=ax,color='#BFD9EC',edgecolor='#8DB7D6',lw=.6)
    P(rivers).plot(ax=ax,color='#8DB7D6',lw=.9)
    P(countries).boundary.plot(ax=ax,color='#5B6470',lw=1.4,linestyle='-.')
    P(roads).plot(ax=ax,color='#FFFFFF',lw=3.2); P(roads).plot(ax=ax,color='#B9A98C',lw=1.4)
    P(fac).plot(ax=ax,color='#AEB6BF',markersize=14,edgecolor='white',lw=.5,zorder=4)
    for r in P(links).itertuples():
        xs,ys=r.geometry.xy; ax.plot(xs,ys,color=col(r.delai_med_h),lw=1.6,ls=(0,(5,3)),alpha=.9,zorder=5)
        if r.distance_km>10 and r.n>=5:
            ax.text(np.mean(xs),np.mean(ys),f"{r.distance_km:.0f} km",fontsize=9,ha='center',va='center',zorder=8,bbox=dict(boxstyle='round,pad=.25',fc='white',ec='#C8CFD8',lw=.6))
    ps=P(sites); ax.scatter(ps.geometry.x,ps.geometry.y,s=sz(ps.n),c=[col(v) for v in ps.delai_med_h],edgecolor='white',lw=1.4,zorder=6,alpha=.95)
    bb0=gpd.GeoSeries([box(30.17,1.515,30.30,1.605)],crs=4326).to_crs(CRS).total_bounds
    pl=P(labs); ax.scatter(pl.geometry.x,pl.geometry.y,marker='s',s=120,c='#1B2430',edgecolor='white',lw=1.5,zorder=7)
    for r in pl.itertuples():
        if bb0[0]<r.geometry.x<bb0[2] and bb0[1]<r.geometry.y<bb0[3]: continue
        ax.text(r.geometry.x,r.geometry.y-2600,r.nom,fontsize=10,fontweight='bold',ha='center',va='top',zorder=9,color='#1B2430',bbox=dict(boxstyle='round,pad=.15',fc='white',ec='none',alpha=.85))
    short={'HGR Getty Etat':'HGR Gety','CTE HGR Bambu':'CTE Bambu','CSR de Kasenyi':'CSR Kasenyi','CSR de Nana':'CSR Nana','CSR de Sabe':'CSR Sabe','Centre de Traitement Ebola (CTE) Elikia':'CTE Elikia'}
    lab_off={'HGR Getty Etat':(2500,0,'left'),'CTE HGR Bambu':(2500,0,'left'),'HGR Tchomia':(2300,1500,'left'),'CSR Lodjo':(2300,0,'left'),'CSR de Nana':(2300,-2600,'left'),'CSR de Sabe':(2300,2200,'left'),'CSR de Kasenyi':(-3200,1800,'right')}
    for r in ps.itertuples():
        if r.site in lab_off:
            dx,dy,ha=lab_off[r.site]; dd=f"{r.delai_med_h:.1f} h".replace('.',',' if lg=='fr' else '.') if r.delai_med_h==r.delai_med_h else ''
            ax.text(r.geometry.x+dx,r.geometry.y+dy,f"{short.get(r.site,r.site)} ({r.n})\n{dd}",fontsize=9.5,ha=ha,va='center',zorder=9,color='#1B2430')
    # towns & zones
    pt=P(towns)
    for r in pt.itertuples():
        if r.NAME in ('Nebbi','Pakwach','Arua','Kibale'): continue
        if r.NAME in ('Bunia',): continue
    zc_g=P(gpd.GeoDataFrame(zc,geometry=gpd.points_from_xy(zc.longitude_retenue,zc.latitude_retenue),crs=4326))
    zoff={'Gety':(-6000,2500),'Tchomia':(9000,-9000),'Nyankunde':(-4000,-3000),'Nizi':(7000,2500),'Bambu':(0,6000),'Mongbwalu':(-2000,9000)}
    for z,r in zc_g.iterrows():
        if z in ('Bunia','Rwampara','Komanda','Aru','Logo','Niania','Mambasa','Mandima'): continue
        dx,dy=zoff.get(z,(0,0)); x,y=r.geometry.x+dx,r.geometry.y+dy
        if E[0]<x<E[2] and E[1]<y<E[3]: ax.text(x,y,L['zs']+z.upper(),fontsize=10,color='#6B7684',fontstyle='italic',fontweight='bold',ha='center',zorder=3,alpha=.9)
    # geographic labels
    def lbl(lon,lat,t,**k):
        p=gpd.GeoSeries([Point(lon,lat)],crs=4326).to_crs(CRS)[0]; ax.text(p.x,p.y,t,**k)
    lbl(30.72,1.62,L['lake'],fontsize=12,color='#3E7CB1',fontstyle='italic',rotation=52,ha='center',zorder=3)
    lbl(30.93,1.30,L['ug'],fontsize=13,color='#7A838D',fontweight='bold',ha='center',zorder=3)
    lbl(29.90,1.10,L['drc'],fontsize=13,color='#7A838D',fontweight='bold',ha='left',zorder=3)
    # Bunia box
    bb=gpd.GeoSeries([box(30.17,1.515,30.30,1.605)],crs=4326).to_crs(CRS).total_bounds
    ax.add_patch(Rectangle((bb[0],bb[1]),bb[2]-bb[0],bb[3]-bb[1],fill=False,ec='#1B2430',lw=1.2,zorder=10))
    ax.text(bb[0]-1500,bb[1]+(bb[3]-bb[1])/2,'Bunia',fontsize=11,fontweight='bold',ha='right',va='center',zorder=10,bbox=dict(boxstyle='round,pad=.2',fc='white',ec='none',alpha=.85))
    ax.set_xlim(E[0],E[2]); ax.set_ylim(E[1],E[3]); ax.set_aspect('equal')
    # graticule ticks
    lons=np.arange(29.8,31.01,0.2); lats=np.arange(1.2,2.21,0.2)
    xt=[gpd.GeoSeries([Point(v,1.6)],crs=4326).to_crs(CRS)[0].x for v in lons]; yt=[gpd.GeoSeries([Point(30.4,v)],crs=4326).to_crs(CRS)[0].y for v in lats]
    ax.set_xticks(xt,[f"{v:.1f}°E" for v in lons],fontsize=8.5,color='#5B6470'); ax.set_yticks(yt,[f"{v:.1f}°N" for v in lats],fontsize=8.5,color='#5B6470')
    ax.tick_params(length=3,direction='in',top=True,right=True,labeltop=False,labelright=False)
    for s in ax.spines.values(): s.set_color('#1B2430'); s.set_linewidth(1.2)
    # scale bar & north
    x0=E[0]+6000; y0=E[1]+6000
    for i,c in enumerate(['#1B2430','white','#1B2430','white']): ax.add_patch(Rectangle((x0+i*5000,y0),5000,1100,fc=c,ec='#1B2430',lw=.8,zorder=11))
    for i,t in enumerate(['0','5','10','15','20 km']): ax.text(x0+i*5000,y0+1800,t,fontsize=8.5,ha='center',zorder=11)
    nx,ny=E[2]-7000,E[3]-14000
    ax.add_patch(FancyArrow(nx,ny,0,7000,width=900,head_width=3200,head_length=3500,fc='#1B2430',ec='#1B2430',zorder=11)); ax.text(nx,ny+9500,'N',fontsize=13,fontweight='bold',ha='center',zorder=11)
    # Bunia inset
    a2=fig.add_axes([0.655,0.47,0.32,0.36]); a2.set_facecolor('#F4F1EA')
    P(roads).plot(ax=a2,color='#FFFFFF',lw=4); P(roads).plot(ax=a2,color='#B9A98C',lw=1.8)
    P(fac).plot(ax=a2,color='#AEB6BF',markersize=22,edgecolor='white',lw=.5,zorder=4)
    for r in P(links).itertuples():
        xs,ys=r.geometry.xy; a2.plot(xs,ys,color=col(r.delai_med_h),lw=1.8,ls=(0,(5,3)),zorder=5)
    a2.scatter(ps.geometry.x,ps.geometry.y,s=sz(ps.n)*0.9,c=[col(v) for v in ps.delai_med_h],edgecolor='white',lw=1.4,zorder=6)
    a2.scatter(pl.geometry.x,pl.geometry.y,marker='s',s=110,c='#1B2430',edgecolor='white',lw=1.5,zorder=7)
    ioff={'HGR Bunia':(500,500,'left'),'CTE Rwankole':(700,-300,'left'),'HGR Rwampara':(0,-900,'center'),'Centre de Traitement Ebola (CTE) Elikia':(-500,400,'right')}
    for r in ps.itertuples():
        if r.site in ioff:
            dx,dy,ha=ioff[r.site]; dd=f"{r.delai_med_h:.1f} h".replace('.',',' if lg=='fr' else '.') if r.delai_med_h==r.delai_med_h else ''
            a2.text(r.geometry.x+dx,r.geometry.y+dy,f"{short.get(r.site,r.site)} ({r.n})\n{dd}",fontsize=9.5,ha=ha,va='center',zorder=9)
    for r in pl.itertuples():
        if bb[0]<r.geometry.x<bb[2] and bb[1]<r.geometry.y<bb[3]: a2.text(r.geometry.x,r.geometry.y-450,r.nom,fontsize=9.5,fontweight='bold',ha='center',va='top',zorder=9,bbox=dict(boxstyle='round,pad=.15',fc='white',ec='none',alpha=.85))
    for r in P(links).itertuples():
        xs,ys=r.geometry.xy; mx,my=np.mean(xs),np.mean(ys)
        if r.distance_km>3 and r.distance_km<10 and bb[0]<mx<bb[2] and bb[1]<my<bb[3]: a2.text(mx,my,f"{r.distance_km:.0f} km",fontsize=8.5,ha='center',zorder=8,bbox=dict(boxstyle='round,pad=.2',fc='white',ec='#C8CFD8',lw=.5))
    a2.set_xlim(bb[0],bb[2]); a2.set_ylim(bb[1],bb[3]); a2.set_aspect('equal'); a2.set_xticks([]); a2.set_yticks([])
    for s in a2.spines.values(): s.set_color('#1B2430'); s.set_linewidth(1.2)
    a2.set_title(L['ins'],fontsize=12,fontweight='bold',loc='left')
    xs0=bb[0]+500; ys0=bb[1]+500
    for i,c in enumerate(['#1B2430','white']): a2.add_patch(Rectangle((xs0+i*1000,ys0),1000,180,fc=c,ec='#1B2430',lw=.8))
    a2.text(xs0,ys0+350,'0',fontsize=8); a2.text(xs0+2000,ys0+350,'2 km',fontsize=8,ha='center')
    # locator
    a3=fig.add_axes([0.83,0.095,0.15,0.25])
    cc=countries.to_crs(CRS); cd=cc[cc.ADM0_A3=='COD']
    cc.plot(ax=a3,color='#E4E6E8',edgecolor='white',lw=.5); cd.plot(ax=a3,color='#F4F1EA',edgecolor='#5B6470',lw=.8)
    a3.add_patch(Rectangle((E[0],E[1]),E[2]-E[0],E[3]-E[1],fill=True,fc='#B42318',alpha=.35,ec='#B42318',lw=1.5))
    cb=cd.total_bounds; a3.set_xlim(cb[0]-100000,cb[2]+200000); a3.set_ylim(cb[1]-100000,cb[3]+100000); a3.set_xticks([]); a3.set_yticks([]); a3.set_aspect('equal')
    a3.set_title(L['loc'],fontsize=11,fontweight='bold',loc='left')
    for s in a3.spines.values(): s.set_color('#5B6470')
    # legend
    lax=fig.add_axes([0.655,0.10,0.14,0.34]); lax.axis('off'); lax.set_xlim(0,1); lax.set_ylim(0,1); lax.set_autoscale_on(False)
    y=1.0; lax.text(0,y,L['lh'],fontsize=10.5,fontweight='bold',va='top'); y-=0.08
    for c,t in [('#1F6FB2',L['l1']),('#E08E1B',L['l2']),('#B42318',L['l3'])]:
        lax.scatter([0.05],[y],s=120,c=c,edgecolor='white',lw=1.2,transform=lax.transAxes); lax.text(0.14,y,t,fontsize=10,va='center'); y-=0.065
    y-=0.02; lax.text(0,y,L['ln'],fontsize=10.5,fontweight='bold',va='top'); y-=0.1
    for n in (10,100,400):
        lax.scatter([0.08],[y],s=sz(n),facecolor='none',edgecolor='#1B2430',lw=1,transform=lax.transAxes,clip_on=False); lax.text(0.26,y,str(n),fontsize=10,va='center'); y-=0.105
    y-=0.0
    items=[(Line2D([],[],marker='s',ls='',color='#1B2430',ms=9),L['lab']),(Line2D([],[],marker='o',ls='',color='#AEB6BF',ms=6),L['fac']),(Line2D([],[],color='#9AA3AE',ls=(0,(5,3)),lw=1.6),L['link']),
           (Line2D([],[],color='#B9A98C',lw=2),L['road']),(Line2D([],[],color='#8DB7D6',lw=1.5),L['riv']),(Line2D([],[],color='#5B6470',lw=1.4,ls='-.'),L['bor'])]
    lax.legend([i[0] for i in items],[i[1] for i in items],loc='upper left',bbox_to_anchor=(-0.02,y+0.02),frameon=False,fontsize=9.5,handlelength=2.2)
    for a_ in (ax,a2,a3): a_.set_xlabel(''); a_.set_ylabel('')
    # titles & notes
    fig.text(0.035,0.955,L['t'],fontsize=21,fontweight='bold',color='#0B2540'); fig.text(0.035,0.925,L['st'],fontsize=13,color='#2B3137')
    fig.text(0.035,0.058,L['src'],fontsize=9,color='#2B3137'); fig.text(0.035,0.038,L['warn'],fontsize=9,color='#A8321F')
    fig.text(0.035,0.018,('Carte : Etienne Ntumba Kabongo, information stratégique STRIDES / EpiC, FHI 360 – septembre 2026' if lg=='fr' else 'Map: Etienne Ntumba Kabongo, Strategic Information STRIDES / EpiC, FHI 360 – September 2026'),fontsize=9,color='#5B6470')
    for ext_ in ('png','pdf'): fig.savefig(f'sortie/carte_ituri/carte_ituri_transport_{lg}.{ext_}',dpi=300 if ext_=='png' else None)
    plt.close(fig)
print('ok')
