import * as L from 'leaflet';

declare module 'leaflet' {
  export function heatLayer(
    latlngs: Array<[number, number, number]>,
    options?: any
  ): any;

  // If @types/leaflet.markercluster is not being picked up correctly:
  export function markerClusterGroup(options?: any): any;

  export interface MarkerClusterGroup extends L.LayerGroup {
    addLayer(layer: L.Layer): this;
    removeLayer(layer: L.Layer): this;
    clearLayers(): this;
  }
}
