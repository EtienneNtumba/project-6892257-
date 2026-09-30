# Carte professionnelle Ituri – transport des échantillons

## Fichiers
- `carte_ituri_transport_fr.pdf` / `_en.pdf` : cartes vectorielles A3 paysage (impression, rapports).
- `carte_ituri_transport_fr.png` / `_en.png` : mêmes cartes en 300 dpi (présentations).
- `ituri_transport_echantillons.gpkg` : GeoPackage à ouvrir dans **QGIS** ou **ArcGIS Pro**, avec 4 couches :
  - `sites_prelevement` : n échantillons, délai médian, attente, transport, distance, part prise en charge le jour même ;
  - `laboratoires` (positions provisoires) ;
  - `liaisons_site_labo` (lignes à vol d'oiseau, avec distance) ;
  - `autres_structures` du référentiel.
- `carte_pro.py` : script de production (GeoPandas + Matplotlib).

## Ouvrir dans QGIS
Couche > Ajouter une couche > Ajouter une couche vecteur > choisir le .gpkg > sélectionner les 4 couches.
Symbologie conseillée : `sites_prelevement` en symboles proportionnels sur `n`, couleur graduée sur `delai_med_h`
(≤ 2 h, 2–4 h, > 4 h). Fond de carte : OpenStreetMap (XYZ Tiles) ou imagerie satellite.

## Ouvrir dans ArcGIS Pro
Catalogue > Ajouter un dossier > glisser les couches du .gpkg dans la carte.

## Reproduire
Placer dans `data/naturalearth/` les couches Natural Earth 10 m (admin_0_countries, lakes, rivers_lake_centerlines,
roads, populated_places, au format GeoJSON), exécuter le pipeline (`out/resultats.pkl`), puis `python carte_pro.py`.

## Limites
Limites des zones de santé non incluses (à ajouter depuis GRID3 / programme national) ; positions non relevées
sur le terrain ; laboratoires placés provisoirement. Document interne : positions de centres de traitement.
