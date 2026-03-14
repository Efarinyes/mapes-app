import { AfterViewInit, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import mapboxgl from 'mapbox-gl'
import { enviroment } from '../../../../environments/environment';

mapboxgl.accessToken = enviroment.mapBoxKey;

@Component({
  selector: 'app-mini-map',
  imports: [],
  templateUrl: './mini-map.html',
  styles: `
    div {
      width: 100%;
      height: 260px;
    }

  `
})
export class MiniMap implements AfterViewInit {

  divElement = viewChild<ElementRef>('map');
  lnglat = input.required<{lng: number, lat:number}>()
  zoom = input<number>(14)

  async ngAfterViewInit() {
    if (!this.divElement()?.nativeElement) return
    await new Promise((resolve) => setTimeout(resolve, 80))

    const element = this.divElement()!.nativeElement

    const map = new mapboxgl.Map({
      container: element,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: this.lnglat(),
      zoom: this.zoom(),
      interactive: false,
      pitch: 30
    })
    new mapboxgl.Marker().setLngLat(this.lnglat()).addTo(map)
  }

}
