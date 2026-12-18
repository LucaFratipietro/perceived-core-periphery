import geopandas as gpd

##This small script reads the geojson 
gdf = gpd.read_file("./data/montreal_arrondissements.geojson")
gdf = gdf.to_crs("EPSG:4326")
gdf.to_file("montreal_arrondissements.geojson", driver="GeoJSON")