import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';

/**
 * Authenticated app shell. Renders the travel-lifecycle navigation
 * (desktop left rail / mobile bottom bar) around the routed content.
 * Only wraps guarded routes, so it never appears on /auth or shared-trip pages.
 */
@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslocoModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent {
  navItems = [
    { link: '/dream', icon: 'pi-cloud', labelKey: 'lifecycle.dream.name' },
    { link: '/home', icon: 'pi-compass', labelKey: 'lifecycle.explore.name' },
    { link: '/trips', icon: 'pi-map', labelKey: 'trips.title' },
    { link: '/remember', icon: 'pi-book', labelKey: 'lifecycle.remember.name' },
  ];
}
