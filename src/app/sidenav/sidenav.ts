import { Component } from '@angular/core';
import { navbarData } from './nav-data';
import { RouterModule } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css',
  imports: [RouterModule, NgClass]
})
export class Sidenav {
  collapsed = false;
  navData = navbarData;
}
