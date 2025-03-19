import { Component, Input, Output, EventEmitter, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" *ngIf="isOpen">
      <div class="bg-white rounded-lg p-4 w-[95vw] h-[95vh] flex flex-col">
        <!-- Header -->
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">Preview Email</h2>
          <div class="flex items-center space-x-4">
            <button (click)="setDevice('mobile')" 
                    [class.text-blue-600]="currentDevice === 'mobile'"
                    class="p-2 hover:bg-gray-100 rounded-full">
              <span class="material-icons">smartphone</span>
            </button>
            <button (click)="setDevice('desktop')"
                    [class.text-blue-600]="currentDevice === 'desktop'"
                    class="p-2 hover:bg-gray-100 rounded-full">
              <span class="material-icons">laptop</span>
            </button>
            <button (click)="closePreview()" class="p-2 hover:bg-gray-100 rounded-full">
              <span class="material-icons">close</span>
            </button>
          </div>
        </div>

        <!-- Preview Container -->
        <div class="flex-1 bg-gray-100 rounded-lg p-4 overflow-hidden">
          <div class="flex items-center justify-center h-full">
            <div class="transform transition-all duration-300" [style.transform]="getDeviceScale()">
              <!-- iPhone 15 Pro Max Frame -->
              <div *ngIf="currentDevice === 'mobile'" class="mx-auto">
                <!-- iPhone Body -->
                <div class="relative" style="width: 430px; height: 932px;">
                  <!-- Phone Frame -->
                  <div class="absolute inset-0">
                    <!-- Side Button (Right) - Volume -->
                    <div class="absolute right-[-2px] top-[200px] w-[2px] h-[80px] bg-[#1D1D1F] rounded-r"></div>
                    <!-- Side Button (Left) - Power -->
                    <div class="absolute left-[-2px] top-[180px] w-[2px] h-[60px] bg-[#1D1D1F] rounded-l"></div>
                    <!-- Main Frame -->
                    <div class="absolute inset-0 bg-[#1D1D1F] rounded-[55px] shadow-xl overflow-hidden">
                      <!-- Camera Array -->
                      <div class="absolute top-4 right-4 w-[100px] h-[100px] bg-[#161617] rounded-3xl p-4 grid grid-cols-2 gap-3">
                        <div class="w-10 h-10 bg-[#222] rounded-full"></div>
                        <div class="w-10 h-10 bg-[#222] rounded-full"></div>
                        <div class="w-10 h-10 bg-[#222] rounded-full"></div>
                      </div>

                      <!-- Dynamic Island -->
                      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-black rounded-b-[24px] z-20"></div>
                      
                      <!-- Status Bar -->
                      <div class="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-8 text-white text-xs z-10">
                        <div class="w-14">9:41</div>
                        <div class="flex items-center space-x-2">
                          <span class="material-icons text-sm">signal_cellular_alt</span>
                          <span class="material-icons text-sm">wifi</span>
                          <span class="material-icons text-sm">battery_full</span>
                        </div>
                      </div>

                      <!-- Screen Content Area -->
                      <div class="absolute top-12 left-0 right-0 bottom-8 bg-white">
                        <div class="h-full overflow-y-auto webkit-scrollbar">
                          <!-- Email Content -->
                          <div class="p-4">
                            <ng-container [ngTemplateOutlet]="emailContentTpl"></ng-container>
                          </div>
                          <!-- Footer -->
                          <div class="mt-8 pt-8 border-t border-gray-200 bg-gray-50">
                            <div class="text-center text-sm text-gray-500 pb-8">
                              <p class="font-semibold">Powered by <span class="font-bold text-2xl"><br>Citamore</span></p>
                              <p class="mt-2">You are receiving this email as you created account with Citamore</p>
                              <p class="mt-1">
                                <a href="#" class="text-blue-500 hover:underline">Unsubscribe here</a>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <!-- Home Indicator -->
                      <div class="absolute bottom-0 left-0 right-0 h-8 bg-white flex items-center justify-center">
                        <div class="w-32 h-1 bg-black rounded-full opacity-30"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- MacBook Frame -->
              <div *ngIf="currentDevice === 'desktop'" class="mx-auto">
                <!-- MacBook Body -->
                <div class="relative" style="width: 1920px;">
                  <!-- Screen Part -->
                  <div class="relative">
                    <!-- Screen Bezel -->
                    <div class="bg-[#1D1D1F] p-6 rounded-3xl shadow-2xl">
                      <!-- Camera -->
                      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#222] rounded-full mt-2"></div>
                      
                      <!-- Screen Content -->
                      <div class="bg-[#2D2D2D] rounded-xl overflow-hidden">
                        <!-- Browser Top Bar -->
                        <div class="h-12 flex items-center">
                          <!-- Traffic Lights -->
                          <div class="flex space-x-2 px-6">
                            <div class="w-3 h-3 rounded-full bg-[#FF5F57] flex items-center justify-center">
                              <span class="material-icons text-xs text-[#FF5F57]/0 hover:text-[#FF5F57]/100">close</span>
                            </div>
                            <div class="w-3 h-3 rounded-full bg-[#FEBC2E] flex items-center justify-center">
                              <span class="material-icons text-xs text-[#FEBC2E]/0 hover:text-[#FEBC2E]/100">remove</span>
                            </div>
                            <div class="w-3 h-3 rounded-full bg-[#28C840] flex items-center justify-center">
                              <span class="material-icons text-xs text-[#28C840]/0 hover:text-[#28C840]/100">fullscreen</span>
                            </div>
                          </div>
                          <!-- Address Bar -->
                          <div class="flex-1 px-4">
                            <div class="bg-[#1D1D1F] rounded-md h-7 flex items-center justify-center max-w-lg mx-auto group">
                              <div class="flex items-center text-gray-400 text-sm">
                                <span class="material-icons text-sm mr-1 text-green-500">lock</span>
                                <span class="group-hover:text-gray-300 transition-colors">mail.google.com</span>
                              </div>
                            </div>
                          </div>
                          <!-- Toolbar Icons -->
                          <div class="px-6 flex space-x-3 text-gray-400">
                            <span class="material-icons">share</span>
                            <span class="material-icons">star_outline</span>
                          </div>
                        </div>

                        <!-- Gmail Interface -->
                        <div class="flex h-[800px] bg-[#F6F8FC]">
                          <!-- Left Sidebar -->
                          <div class="w-56 bg-white flex flex-col">
                            <!-- Compose Button -->
                            <div class="p-3">
                              <button class="flex items-center space-x-2 bg-[#C2E7FF] hover:bg-[#B3D1FF] px-4 py-2 rounded-2xl shadow-sm transition-colors w-full">
                                <span class="material-icons text-[#001D35] text-sm">edit</span>
                                <span class="text-[#001D35] font-medium text-sm">Compose</span>
                              </button>
                            </div>
                            <!-- Mail Navigation -->
                            <div class="flex-1">
                              <div class="px-2 space-y-0.5">
                                <div class="flex items-center space-x-2 px-3 py-1.5 rounded-r-full bg-[#D3E3FD] text-[#001D35]">
                                  <span class="material-icons text-sm">inbox</span>
                                  <span class="font-medium text-sm">Inbox</span>
                                  <span class="ml-auto text-sm font-medium">236</span>
                                </div>
                                <div class="flex items-center space-x-2 px-3 py-1.5 rounded-r-full text-[#001D35] hover:bg-[#EAF1FB]">
                                  <span class="material-icons text-sm">star_outline</span>
                                  <span class="text-sm">Starred</span>
                                </div>
                                <div class="flex items-center space-x-2 px-3 py-1.5 rounded-r-full text-[#001D35] hover:bg-[#EAF1FB]">
                                  <span class="material-icons text-sm">schedule</span>
                                  <span class="text-sm">Snoozed</span>
                                </div>
                                <div class="flex items-center space-x-2 px-3 py-1.5 rounded-r-full text-[#001D35] hover:bg-[#EAF1FB]">
                                  <span class="material-icons text-sm">send</span>
                                  <span class="text-sm">Sent</span>
                                </div>
                                <div class="flex items-center space-x-2 px-3 py-1.5 rounded-r-full text-[#001D35] hover:bg-[#EAF1FB]">
                                  <span class="material-icons text-sm">description</span>
                                  <span class="text-sm">Drafts</span>
                                  <span class="ml-auto text-sm font-medium">43</span>
                                </div>
                              </div>
                            </div>
                            <!-- Labels -->
                            <div class="p-3 border-t border-gray-200">
                              <div class="flex items-center text-[#001D35] text-sm">
                                <span class="material-icons text-sm mr-1">label</span>
                                Labels
                              </div>
                            </div>
                          </div>

                          <!-- Email Content -->
                          <div class="flex-1 flex flex-col bg-white border-l border-gray-200">
                            <!-- Email Header -->
                            <div class="border-b border-gray-200 p-3 bg-white">
                              <div class="flex items-center justify-between mb-3">
                                <div class="flex items-center space-x-2">
                                  <button class="p-1.5 hover:bg-[#EAF1FB] rounded-full">
                                    <span class="material-icons text-[#001D35] text-base">arrow_back</span>
                                  </button>
                                  <h1 class="text-base font-semibold text-[#001D35]">Preview Email</h1>
                                </div>
                                <div class="flex items-center space-x-1">
                                  <button class="p-1.5 hover:bg-[#EAF1FB] rounded-full">
                                    <span class="material-icons text-[#001D35] text-base">archive</span>
                                  </button>
                                  <button class="p-1.5 hover:bg-[#EAF1FB] rounded-full">
                                    <span class="material-icons text-[#001D35] text-base">report_spam</span>
                                  </button>
                                  <button class="p-1.5 hover:bg-[#EAF1FB] rounded-full">
                                    <span class="material-icons text-[#001D35] text-base">delete</span>
                                  </button>
                                  <button class="p-1.5 hover:bg-[#EAF1FB] rounded-full">
                                    <span class="material-icons text-[#001D35] text-base">more_vert</span>
                                  </button>
                                </div>
                              </div>
                              <div class="flex items-start space-x-2">
                                <div class="w-8 h-8 rounded-full bg-[#C2E7FF] flex items-center justify-center text-[#001D35] font-medium text-sm">C</div>
                                <div class="flex-1">
                                  <div class="flex items-center justify-between">
                                    <div>
                                      <h2 class="text-sm font-medium text-[#001D35]">Citamore</h2>
                                      <div class="text-xs text-gray-600">noreply&#64;citamore.com</div>
                                    </div>
                                    <div class="text-xs text-gray-600">10:45 AM</div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <!-- Email Body -->
                            <div class="flex-1 overflow-y-auto webkit-scrollbar bg-white">
                              <div class="max-w-2xl mx-auto p-4">
                                <ng-container [ngTemplateOutlet]="emailContentTpl"></ng-container>
                              </div>
                              <!-- Footer -->
                              <div class="max-w-2xl mx-auto px-4 pb-4">
                                <div class="pt-4 border-t border-gray-200">
                                  <div class="text-center text-xs text-gray-600">
                                    <p class="font-semibold">Powered by <span class="font-bold text-xl"><br>Citamore</span></p>
                                    <p class="mt-1">You are receiving this email as you created account with Citamore</p>
                                    <p class="mt-0.5">
                                      <a href="#" class="text-[#1A73E8] hover:underline">Unsubscribe here</a>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Hinge -->
                    <div class="absolute -bottom-4 left-0 right-0 h-4 bg-[#1D1D1F] rounded-b-lg"></div>
                  </div>

                  <!-- Base Part -->
                  
                </div>
              </div>

              <!-- Email Content Template -->
              <ng-template #emailContentTpl>
                <ng-container *ngFor="let content of emailContent">
                  <div [ngSwitch]="content.type" class="mb-4">
                    <!-- Title -->
                    <h2 *ngSwitchCase="'title'"
                        [style.fontFamily]="content.style?.fontFamily || '-apple-system, BlinkMacSystemFont, SF Pro Display, Segoe UI, Roboto, Helvetica Neue, sans-serif'"
                        [style.fontSize]="content.style?.fontSize"
                        [style.color]="content.style?.color"
                        [style.fontWeight]="content.style?.bold ? 'bold' : 'normal'"
                        [style.fontStyle]="content.style?.italic ? 'italic' : 'normal'"
                        [style.textDecoration]="content.style?.underline ? 'underline' : 'none'"
                        [style.textAlign]="content.style?.alignment || 'center'"
                        class="text-3xl font-bold">
                      {{content.content || 'Add a catchy title'}}
                    </h2>

                    <!-- Paragraph -->
                    <p *ngSwitchCase="'paragraph'"
                       [style.fontFamily]="content.style?.fontFamily || '-apple-system, BlinkMacSystemFont, SF Pro Text, Segoe UI, Roboto, Helvetica Neue, sans-serif'"
                       [style.fontSize]="content.style?.fontSize"
                       [style.color]="content.style?.color"
                       [style.fontWeight]="content.style?.bold ? 'bold' : 'normal'"
                       [style.fontStyle]="content.style?.italic ? 'italic' : 'normal'"
                       [style.textDecoration]="content.style?.underline ? 'underline' : 'none'"
                       [style.textAlign]="content.style?.alignment"
                       class="text-gray-600">
                      {{content.content}}
                    </p>

                    <!-- Divider -->
                    <hr *ngSwitchCase="'divider'" class="my-4 border-gray-200">

                    <!-- Image -->
                    <div *ngSwitchCase="'image'" class="text-center">
                      <img [src]="content.content" 
                           *ngIf="content.content"
                           class="max-w-full inline-block rounded-lg shadow-sm">
                    </div>

                    <!-- Button -->
                    <div *ngSwitchCase="'button'" class="text-center">
                      <button class="bg-[#007AFF] text-white px-6 py-2.5 rounded-lg hover:bg-[#0063CC] transition-colors shadow-sm">
                        {{content.content || 'Button'}}
                      </button>
                    </div>

                    <!-- Social -->
                    <div *ngSwitchCase="'social'" class="flex justify-center space-x-6">
                      <span class="cursor-pointer hover:text-[#007AFF] transition-colors">Facebook</span>
                      <span class="cursor-pointer hover:text-[#007AFF] transition-colors">Twitter</span>
                      <span class="cursor-pointer hover:text-[#007AFF] transition-colors">Instagram</span>
                    </div>
                  </div>
                </ng-container>
              </ng-template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      .webkit-scrollbar {
        scrollbar-width: thin;
        scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
      }
      .webkit-scrollbar::-webkit-scrollbar {
        width: 4px;
      }
      .webkit-scrollbar::-webkit-scrollbar-track {
        background: transparent;
      }
      .webkit-scrollbar::-webkit-scrollbar-thumb {
        background-color: rgba(0, 0, 0, 0.2);
        border-radius: 2px;
      }
      .webkit-scrollbar::-webkit-scrollbar-thumb:hover {
        background-color: rgba(0, 0, 0, 0.3);
      }

      /* Hide scrollbar for mobile */
      @media (max-width: 768px) {
        .webkit-scrollbar::-webkit-scrollbar {
          width: 0px;
        }
      }
    </style>
  `
})
export class PreviewComponent {
  @Input() emailContent: any[] = [];
  @Input() isOpen: boolean = false;
  @Output() isOpenChange = new EventEmitter<boolean>();
  
  currentDevice: 'mobile' | 'desktop' = 'desktop';

  setDevice(device: 'mobile' | 'desktop') {
    this.currentDevice = device;
  }

  closePreview() {
    this.isOpen = false;
    this.isOpenChange.emit(false);
  }

  getDeviceScale(): string {
    if (this.currentDevice === 'mobile') {
      return 'scale(0.8)';
    } else {
      return 'scale(0.75)';
    }
  }
} 