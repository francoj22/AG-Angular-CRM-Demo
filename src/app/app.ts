import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AgCharts } from 'ag-charts-angular';
import {
  AgBarSeriesOptions,
  AgChartOptions,
  AllCommunityModule,
  ModuleRegistry,
} from 'ag-charts-community';
import {
  LucideChartColumn,
  LucideFolder,
  LucideIconData,
  LucideSettings,
  LucideDynamicIcon,
  LucideUsers,
} from '@lucide/angular';
import { getData } from './data';

interface NavItem {
  label: string;
  route: string;
  icon: LucideIconData;
}

ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AgCharts, LucideDynamicIcon],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  isCollapsed = signal(false);

  navItems: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: LucideChartColumn.icon },
    { label: 'Projects', route: '/projects', icon: LucideFolder.icon },
    { label: 'Team', route: '/team', icon: LucideUsers.icon },
    { label: 'Settings', route: '/settings', icon: LucideSettings.icon },
  ];

  options: AgChartOptions;
  pieChartGraph: AgChartOptions;

  constructor() {
    this.options = {
      data: [
        { month: 'Jan', avgTemp: 2.3, iceCreamSales: 162000 },
        { month: 'Mar', avgTemp: 6.3, iceCreamSales: 302000 },
        { month: 'May', avgTemp: 16.2, iceCreamSales: 800000 },
        { month: 'Jul', avgTemp: 22.8, iceCreamSales: 1254000 },
        { month: 'Sep', avgTemp: 14.5, iceCreamSales: 950000 },
        { month: 'Nov', avgTemp: 8.9, iceCreamSales: 200000 },
      ],
      series: [
        {
          type: 'bar',
          xKey: 'month',
          yKey: 'iceCreamSales',
        } as AgBarSeriesOptions,
      ],
    };

    this.pieChartGraph = {
      data: getData(),
      title: {
        text: 'Portfolio Composition',
      },
      series: [
        {
          type: 'pie',
          angleKey: 'amount',
          legendItemKey: 'asset',
        },
      ],
    };
  }

  toggleSidebar(): void {
    this.isCollapsed.update((state) => !state);
  }
}
