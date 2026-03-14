
import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import mapboxgl, { LngLatLike } from 'mapbox-gl';
import { enviroment } from '../../../environments/environment';
import { JsonPipe } from '@angular/common';


mapboxgl.accessToken = enviroment.mapBoxKey

interface Marker {
  id: string,
  mapboxMarker: mapboxgl.Marker
}

@Component({
  selector: 'app-markers-page',
  imports: [JsonPipe],
  templateUrl: './markers-page.html',
})
export class MarkersPage implements AfterViewInit {

  divElement = viewChild<ElementRef>('map')
  map = signal<mapboxgl.Map | null>(null)
  markers = signal<Marker[]>([])

  async ngAfterViewInit() {
    if (!this.divElement) return

    await new Promise((resolve) => setTimeout(resolve, 80))

    const element = this.divElement()?.nativeElement


    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: [2.45349, 41.54678], // starting position [lng, lat]
      zoom: 18, // starting zoom
    });

    // const marker = new mapboxgl.Marker({
    //   draggable: false, color:'blue'
    // }).setLngLat([2.45349, 41.54678]).addTo(map)

    // marker.on('dragend', (event) => {
    //   console.log(event)
    // })

    this.mapListeners(map)
  }

  mapListeners(map: mapboxgl.Map) {

    map.on('click', (event) => this.mapClick(event))

    this.map.set(map)
  }
  mapClick(event: mapboxgl.MapMouseEvent) {

    if (!this.map()) return;
    const map = this.map()!;
    const coords = event.lngLat;
    const color = '#xxxxxx'.replace(/x/g, (y) =>
      ((Math.random() * 16) | 0).toString(16)
    );

    const mapboxMarker = new mapboxgl.Marker({
      color: color
    }).setLngLat(coords).addTo(map)

    const newMarker: Marker = {
      'id': crypto.randomUUID(),
      mapboxMarker: mapboxMarker
    }

    this.markers.set([newMarker, ...this.markers()])
    console.log(this.markers())

  }
  flyToMarker(lngLat: LngLatLike) {
    if (!this.map()) return;

    this.map()?.flyTo({
      center: lngLat
    })
  }

  deleteMarker(marker: Marker) {
    if (!this.map()) return;
    const map = this.map()!;

    marker.mapboxMarker.remove();

    this.markers.set(this.markers().filter( m => m.id != marker.id))
  }
}
