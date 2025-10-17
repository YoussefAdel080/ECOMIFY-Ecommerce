import { inject, Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class ToastingService {
  private toastr = inject(ToastrService);
  readonly toastConfig = {
    titleClass: 'font-bold text-md text-white',
    extendedTimeOut: 5000,
    easing: 'ease-in',
    progressBar: true,
    closeButton: true,
    tapToDismiss: true,
    newestOnTop: false,
  };

  success(message: string, title: string) {
    this.toastr.success(message, title, {
      ...this.toastConfig,
      toastClass:
        'ngx-toastr text-[1rem] bg-white border-l-8 border-[#4ade80]-500 success',
      messageClass: 'text-white text-[12px] color-[#656565]',
    });
  }
  error(message: string, title: string) {
    this.toastr.error(message, title, {
      ...this.toastConfig,
      toastClass:
        'ngx-toastr text-[1rem] bg-white border-l-8 border-[#ef4444]-500 danger',
      messageClass: 'text-white text-[12px] color-[#656565]',
    });
  }
  warning(message: string, title: string) {
    this.toastr.warning(message, title, {
      ...this.toastConfig,
      toastClass:
        'ngx-toastr text-[1rem] bg-white border-l-8 border-[#ffc107]-500 warning',
      messageClass: 'text-white text-[12px] color-[#656565]',
    });
  }
  info(message: string, title: string) {
    this.toastr.info(message, title, {
      ...this.toastConfig,
      toastClass:
        'ngx-toastr text-[1rem] bg-white border-l-8 border-[#17a2b8]-500 info',
      messageClass: 'text-white text-[12px] color-[#656565]',
    });
  }
}
