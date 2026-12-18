import geopandas as gpd

##This small script reads the geojson file, and reprojects it to the WGS84 coordinate reference system (EPSG:4326) and saves it as a new geojson file. This is necessary because Leaflet requires the data to be in this coordinate reference system in order to display it correctly on the map.
gdf = gpd.read_file("./data/montreal_arrondissements.geojson")
gdf = gdf.to_crs("EPSG:4326")
gdf.to_file("montreal_arrondissements.geojson", driver="GeoJSON")

#Note: You should make an venv for running the python script based on the requirements.txt file. You can do this by running the following commands in your gitbash terminal:
# py -m venv .venv
# source .venv/Scripts/activate
# python -m pip install --upgrade pip
# python -m pip install -r requirements.txt
# python reproject_geojson.py data/montreal_arrondissements.geojson