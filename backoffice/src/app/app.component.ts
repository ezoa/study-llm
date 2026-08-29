import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
  <div class="w-full h-full bg-white">
    <router-outlet></router-outlet>
</div>
  `
})
export class AppComponent {
  isCollapsed = false;
}
