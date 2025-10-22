import { Component } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  public pages: Array<{title: string, path: string}> = [];
  public router: Router;

  constructor(
    public menu: MenuController,
    router: Router
  ) {
    this.router = router;
    this.buildPages();
  }

  buildPages() {
    this.pages = [
      {title: 'Products', path: '/home'}
    ];
  }

  openPage(page: {title: string, path: string}) {
    this.menu.close();
    this.router.navigate([page.path]);
  }
}
