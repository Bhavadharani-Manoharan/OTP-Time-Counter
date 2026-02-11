import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit, OnDestroy {

  showSignup = true;
  showOtp = false;

  username = '';
  password = '';
  confirmPassword = '';

  showPassword = false;
  showConfirmPassword = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  otp = '';
  timer = signal(60);
  otpExpired = signal(false);
  intervalId: any;

  resendUsed = false;
  otpVerified = false;

  usernameError = '';
  passwordError = '';
  confirmPasswordError = '';
  otpError = '';

  isUsernameValid = false;
  isPasswordValid = false;

  passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9]).{12}$/;

  ngOnInit() {
    const isOtpActive = localStorage.getItem('otpActive');
    const savedTime = localStorage.getItem('otpTime');

    if (isOtpActive === 'true' && savedTime) {
      this.showSignup = false;
      this.showOtp = true;
      this.timer.set(+savedTime);
      this.startTimer();
    }
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  validateUsername(event: any) {
    let value = event.target.value.replace(/[^A-Za-z .]/g, '');
    event.target.value = value;
    this.username = value;

    this.usernameError = '';
    this.isUsernameValid = false;

    if (value.length > 30) {
      this.usernameError = 'Username maximum 30 characters only';
      return;
    }

    if (value.length > 0 && value.length < 3) {
      this.usernameError = 'Username must be at least 3 characters';
      return;
    }

    if (value.length >= 3) {
      this.isUsernameValid = true;
    }
  }

  validatePassword() {
    this.isPasswordValid = false;
    this.passwordError = '';
    this.confirmPasswordError = '';

    if (!this.passwordRegex.test(this.password)) {
      this.passwordError =
        'Password must be 12 characters with 1 uppercase, 1 lowercase & 1 symbol';
      return;
    }

    if (this.confirmPassword.length > 0 && this.password !== this.confirmPassword) {
      this.confirmPasswordError = 'Passwords do not match';
      return;
    }

    this.isPasswordValid = true;
  }

  signup() {
    this.showSignup = false;
    this.showOtp = true;

    this.timer.set(60);
    this.otpExpired.set(false);
    this.resendUsed = false;
    this.otpVerified = false;

    localStorage.setItem('otpActive', 'true');
    localStorage.setItem('otpTime', '60');

    this.startTimer();
  }

  startTimer() {
    if (this.intervalId) clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      if (this.timer() > 0) {
        this.timer.update(v => v - 1);
        localStorage.setItem('otpTime', this.timer().toString());
      } else {
        this.otpExpired.set(true);
        clearInterval(this.intervalId);
      }
    }, 1000);
  }

  blockNonDigits(event: KeyboardEvent) {
    if (!/[0-9]/.test(event.key)) {
      event.preventDefault();
    }
  }

  sanitizeOtp(event: any) {
    const value = event.target.value.replace(/[^0-9]/g, '');
    event.target.value = value;
    this.otp = value;
  }

  verifyOtp() {
    this.otpError = '';

    if (this.otp.length !== 6) {
      this.otpError = 'Please enter 6 digit OTP';
      return;
    }

    this.otpVerified = true;

    setTimeout(() => this.resetToSignup(), 1500);
  }

  resendOtp() {
    this.resendUsed = true;
    this.timer.set(60);
    this.otpExpired.set(false);
    this.startTimer();
  }

  resetToSignup() {
    localStorage.clear();

    this.showSignup = true;
    this.showOtp = false;

    this.username = '';
    this.password = '';
    this.confirmPassword = '';
    this.otp = '';

    this.isUsernameValid = false;
    this.isPasswordValid = false;

    this.usernameError = '';
    this.passwordError = '';
    this.confirmPasswordError = '';
    this.otpError = '';

    this.timer.set(60);
    this.otpExpired.set(false);
    this.resendUsed = false;
    this.otpVerified = false;

    if (this.intervalId) clearInterval(this.intervalId);
  }
}

// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common'; //for ngif ng for
// import { FormsModule } from '@angular/forms'; // for [(ngmodel)]

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   showSignup = true;
//   showOtp = false;

//   username = ''; // var to stre
//   password = '';
//   confirmPassword = '';

//   showPassword = false;
//   showConfirmPassword = false;

//   togglePassword() {
//     this.showPassword = !this.showPassword;
//   }

//   toggleConfirmPassword() {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }

//   isUsernameValid = false;
//   isPasswordValid = false;

//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';

//   passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9]).{12}$/; 

//   otp = ''; //otp var
//   otpError = '';
//   otpVerified = false;
//   resendUsed = false;

//   timer = signal(60); 
//   otpExpired = signal(false);
//   intervalId: any;//TO return set interval

  
//   ngOnInit() {
//     const otpActive = localStorage.getItem('otpActive');//browse the thing while type input
//     const otpTime = localStorage.getItem('otpTime'); //get-read stored value

//     if (otpActive === 'true' && otpTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+otpTime); //unary plus to convert the stored OTP time into a number before setting the timer signal
//       this.startTimer();
//     }
//   }

//   ngOnDestroy() {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }

//   validateUsername(event: any) {
//     let value = event.target.value.replace(/[^A-Za-z .]/g, '');
//     //value entered by the user in the input element during an event
//     event.target.value = value;
//     this.username = value;

//     this.usernameError = '';
//     this.isUsernameValid = false;

//     if (value.length > 30) {
//       this.usernameError = 'Username maximum 30 characters only';
//       return;
//     }

//     if (value.length > 0 && value.length < 3) {
//       this.usernameError = 'Username must be at least 3 characters';
//       return;
//     }

//     if (value.length >= 3) this.isUsernameValid = true;
  
//   }
// //   sanitizeOtp(event: any) {
// //   const value = event.target.value.replace(/[^0-9]/g, '');
// //   event.target.value = value;
// //   this.otp = value;
// // }


//   //pwd 
//   validatePassword() {
//     this.isPasswordValid = false;
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     if (!this.passwordRegex.test(this.password)) {
//       this.passwordError =
//         'Password must be 12 characters with 1 uppercase, 1 lowercase & 1 symbol';
//       return;
//     }

//     if (this.confirmPassword.length > 0 && this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//       return;
//     }

//     this.isPasswordValid = true;
//   }
//   signup() {
//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true'); //browser strge for activate
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }
// //autoblock
//   blockNonDigits(event: KeyboardEvent) {
//     const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'];
//     if (allowedKeys.includes(event.key)) return;
//     if (!/^[0-9]$/.test(event.key)) {
//       event.preventDefault();           
//     }
//   }
//   verifyOtp() {
//     this.otpError = '';
//     const otpRegex = /^[0-9]{6}$/;
//     if (!otpRegex.test(this.otp)) {
//       this.otpError = 'Please enter 6 digit OTP';
//       return;
//     }
//     this.otpVerified = true;

//     setTimeout(() => {
//       this.resetToSignup();
//     }, 1500);
//   }
//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer().toString());
//       } else {
//         clearInterval(this.intervalId);
//         this.otpExpired.set(true);
//       }
//     }, 1000);
//   }
//   resendOtp() {
//     if (this.resendUsed) return;

//     this.resendUsed = true;
//     this.otp = '';
//     this.otpError = '';

//     this.timer.set(60);
//     this.otpExpired.set(false);
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }
//   resetToSignup() {
//     localStorage.clear();

//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.usernameError = '';
//     this.passwordError = '';
//     this.confirmPasswordError = '';
//     this.otpError = '';

//     this.otpVerified = false;
//     this.resendUsed = false;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }


//-------------------------------------------------------------------------------------------------------------------------------------
// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   /* ---------- PAGE CONTROL ---------- */
//   showSignup = true;
//   showOtp = false;

//   /* ---------- FORM FIELDS ---------- */
//   username = '';
//   password = '';
//   confirmPassword = '';
//   otp = '';

//   /* ---------- PASSWORD TOGGLE ---------- */
//   showPassword = false;
//   showConfirmPassword = false;

//   togglePassword() {
//     this.showPassword = !this.showPassword;
//   }

//   toggleConfirmPassword() {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }

//   /* ---------- OTP TIMER ---------- */
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;

//   /* ---------- VALIDATION FLAGS ---------- */
//   isUsernameValid = false;
//   isPasswordValid = false;

//   /* ---------- ERROR MESSAGES ---------- */
//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';
//   otpError = '';

//   /* ---------- PASSWORD RULE ---------- */
//   passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9]).{12}$/;

//   /* ---------- INIT ---------- */
//   ngOnInit() {
//     // Always start with Signup page
//     this.showSignup = true;
//     this.showOtp = false;

//     // Clear old OTP state to avoid flow break
//     localStorage.removeItem('otpActive');
//     localStorage.removeItem('otpTime');
//   }

//   ngOnDestroy() {
//     if (this.intervalId) {
//       clearInterval(this.intervalId);
//     }
//   }

//   /* ---------- USERNAME VALIDATION ---------- */
//   validateUsername(event: any) {
//     let value: string = event.target.value;
//     value = value.replace(/[^A-Za-z .]/g, '');
//     event.target.value = value;
//     this.username = value;

//     this.usernameError = '';
//     this.isUsernameValid = false;

//     if (value.length > 30) {
//       this.usernameError = 'Username maximum 30 characters only';
//       return;
//     }

//     if (value.length > 0 && value.length < 3) {
//       this.usernameError = 'Username must be at least 3 characters';
//       return;
//     }

//     if (value.length >= 3) {
//       this.isUsernameValid = true;
//     }
//   }

//   /* ---------- PASSWORD VALIDATION ---------- */
//   validatePassword() {
//     this.isPasswordValid = false;
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     if (!this.passwordRegex.test(this.password)) {
//       this.passwordError =
//         'Password must be 12 characters with 1 uppercase, 1 lowercase & 1 symbol';
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//       return;
//     }

//     this.isPasswordValid = true;
//   }

//   /* ---------- SIGNUP ---------- */
//   signup() {
//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true');
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }

//   /* ---------- OTP TIMER ---------- */
//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   /* ---------- OTP INPUT ---------- */
//   allowOnlyDigits(event: any) {
//     this.otp = event.target.value.replace(/[^0-9]/g, '');
//   }

//   /* ---------- OTP VERIFY ---------- */
//   verifyOtp() {
//     this.otpError = '';

//     if (this.otp.length !== 6) {
//       this.otpError = 'Enter 6 digit OTP';
//       return;
//     }

//     this.resetToSignup();
//   }

//   /* ---------- RESET ---------- */
//   resetToSignup() {
//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.usernameError = '';
//     this.passwordError = '';
//     this.confirmPasswordError = '';
//     this.otpError = '';

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }
// //-----------------------------------------------------------------------------------------------------------------------------------

// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   showSignup = true;
//   showOtp = false;

//   username = '';
//   password = '';
//   confirmPassword = '';

//   /* password toggle */
//   showPassword = false;
//   showConfirmPassword = false;

//   togglePassword() {
//     this.showPassword = !this.showPassword;
//   }

//   toggleConfirmPassword() {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }

//   otp = '';
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;

//   showToast = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';

//   isUsernameValid = false;
//   isPasswordValid = false;

//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';
//   otpError = '';

//   /* ✅ PASSWORD REGEX */
//   passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9]).{12}$/;

//   ngOnInit() {
//     const isOtpActive = localStorage.getItem('otpActive');
//     const savedTime = localStorage.getItem('otpTime');

//     if (isOtpActive === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime);
//       this.startTimer();
//     }
//   }

//   ngOnDestroy() {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }

//   showNotification(msg: string, type: 'success' | 'error') {
//     this.toastMessage = msg;
//     this.toastType = type;
//     this.showToast = true;
//     setTimeout(() => this.showToast = false, 3000);
//   }

//   /* ---------- USERNAME ---------- */
//   validateUsername(event: any) {
//     let value: string = event.target.value;
//     value = value.replace(/[^A-Za-z .]/g, '');
//     event.target.value = value;
//     this.username = value;

//     this.usernameError = '';
//     this.isUsernameValid = false;

//     if (value.length > 30) {
//       this.username = value.slice(0, 30);
//       event.target.value = this.username;
//       this.usernameError = 'Username maximum 30 characters only';
//       return;
//     }

//     if (value.length > 0 && value.length < 3) {
//       this.usernameError = 'Username must be at least 3 characters';
//       return;
//     }

//     if (value.length >= 3) {
//       this.isUsernameValid = true;
//     }
//   }

//   /* ---------- PASSWORD (REGEX BASED) ---------- */
//   validatePassword() {
//     this.isPasswordValid = false;
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     if (!this.passwordRegex.test(this.password)) {
//       this.passwordError =
//         'Password must be 12 characters with 1 uppercase, 1 lowercase & 1 symbol';
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//       return;
//     }

//     this.isPasswordValid = true;
//   }

//   signup() {
//     this.showNotification('Signup successful', 'success');
//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true');
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }

//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer().toString());
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   allowOnlyDigits(event: any) {
//     event.target.value = event.target.value.replace(/[^0-9]/g, '');
//     this.otp = event.target.value;
//   }

//   verifyOtp() {
//     this.otpError = '';

//     if (this.otp.length !== 6) {
//       this.otpError = 'Enter 6 digit OTP';
//       return;
//     }

//     this.showNotification('OTP verified successfully', 'success');
//     setTimeout(() => this.resetToSignup(), 1500);
//   }

//   resetToSignup() {
//     localStorage.clear();
//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.usernameError = '';
//     this.passwordError = '';
//     this.confirmPasswordError = '';
//     this.otpError = '';

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }
//------------------------------------------------------------------------------------------------------------------------------------------
// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

  
//   showSignup = true;
//   showOtp = false;

  
//   username = '';
//   password = '';
//   confirmPassword = '';

  
//   otp = '';
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;

  
//   showToast = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';

  
//   isUsernameValid = false;
//   isPasswordValid = false;

  
//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';
//   otpError = '';

  
//   ngOnInit() {
//     const isOtpActive = localStorage.getItem('otpActive');
//     const savedTime = localStorage.getItem('otpTime');

//     if (isOtpActive === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime);
//       this.startTimer();
//     }
//   }

//   ngOnDestroy() {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }

//   /* ---------- TOAST ---------- */
//   showNotification(msg: string, type: 'success' | 'error') {
//     this.toastMessage = msg;
//     this.toastType = type;
//     this.showToast = true;
//     setTimeout(() => this.showToast = false, 3000);
//   }

//   validateUsername(event: any) {

//     let value: string = event.target.value;

//     // allow a, s , .
//     value = value.replace(/[^A-Za-z .]/g, '');

//     //(auto-block)
//     event.target.value = value;
//     this.username = value;

//     this.usernameError = '';
//     this.isUsernameValid = false;

//     // max 30 characters
//     if (value.length > 30) {
//       this.username = value.slice(0, 30);
//       event.target.value = this.username;
//       this.usernameError = 'Username maximum 30 characters only';
//       return;
//     }

//     // min 3 characters
//     if (value.length > 0 && value.length < 3) {
//       this.usernameError = 'Username must be at least 3 characters';
//       return;
//     }

//     if (value.length >= 3 && value.length <= 30) {
//       this.isUsernameValid = true;
//     }
//   }

//   /* ---------- PASSWORD ---------- */
//   validatePassword() {
//     this.isPasswordValid = false;
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     if (this.password.length !== 12) {
//       this.passwordError = 'Password must be exactly 12 characters';
//       return;
//     }

//     let hasUpper = false;
//     let hasLower = false;
//     let hasSymbol = false;

//     for (let ch of this.password) {
//       const code = ch.charCodeAt(0);
//       if (code >= 65 && code <= 90) hasUpper = true;
//       else if (code >= 97 && code <= 122) hasLower = true;
//       else hasSymbol = true;
//     }

//     if (!hasUpper || !hasLower || !hasSymbol) {
//       this.passwordError =
//         'Password must contain 1 uppercase, 1 lowercase & 1 symbol';
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//       return;
//     }

//     this.isPasswordValid = true;
//   }

//   /* ---------- SIGNUP ---------- */
//   signup() {
//     this.showNotification('Signup successful', 'success');

//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true');
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }

//   /* ---------- TIMER ---------- */
//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer().toString());
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   /* ---------- OTP ---------- */
//   allowOnlyDigits(event: any) {
//     event.target.value = event.target.value.replace(/[^0-9]/g, '');
//     this.otp = event.target.value;
//   }

//   verifyOtp() {
//     this.otpError = '';

//     if (this.otp.length !== 6) {
//       this.otpError = 'Enter 6 digit OTP';
//       return;
//     }

//     this.showNotification('OTP verified successfully', 'success');
//     setTimeout(() => this.resetToSignup(), 1500);
//   }

//   resetToSignup() {
//     localStorage.clear();
//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.usernameError = '';
//     this.passwordError = '';
//     this.confirmPasswordError = '';
//     this.otpError = '';

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }

//------------------------------------------------------------------------------------------------------------------------------------//
// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   showSignup = true;
//   showOtp = false;

//   username = '';
//   password = '';
//   confirmPassword = '';

//   otp = '';
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;

//   showToast = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';

//   isUsernameValid = false;
//   isPasswordValid = false;

//   /* error messages */
//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';
//   otpError = '';

//   ngOnInit() {
//     const isOtpActive = localStorage.getItem('otpActive');
//     const savedTime = localStorage.getItem('otpTime');

//     if (isOtpActive === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime);
//       this.startTimer();
//     }
//   }

//   ngOnDestroy() {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }

//   showNotification(msg: string, type: 'success' | 'error') {
//     this.toastMessage = msg;
//     this.toastType = type;
//     this.showToast = true;
//     setTimeout(() => this.showToast = false, 3000);
//   }

//   /* ---------- USERNAME VALIDATION ---------- */
//   validateUsername(value: string) {
//     this.isUsernameValid = false;
//     this.usernameError = '';

//     if (value.length > 30) {
//       this.usernameError = 'Username must be max 30 characters';
//       return;
//     }

//     for (let ch of value) {
//       const code = ch.charCodeAt(0);
//       const isUpper = code >= 65 && code <= 90;
//       const isLower = code >= 97 && code <= 122;
//       const isSpace = ch === ' ';

//       if (!(isUpper || isLower || isSpace)) {
//         this.usernameError = 'Only alphabets and spaces allowed';
//         return;
//       }
//     }

//     if (value.length > 0) {
//       this.isUsernameValid = true;
//     }
//   }

//   /* ---------- PASSWORD VALIDATION ---------- */
//   validatePassword() {
//     this.isPasswordValid = false;
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     if (this.password.length !== 12) {
//       this.passwordError = 'Password must be exactly 12 characters';
//       return;
//     }

//     let hasUpper = false;
//     let hasLower = false;
//     let hasSymbol = false;

//     for (let ch of this.password) {
//       const code = ch.charCodeAt(0);
//       if (code >= 65 && code <= 90) hasUpper = true;
//       else if (code >= 97 && code <= 122) hasLower = true;
//       else hasSymbol = true;
//     }

//     if (!hasUpper || !hasLower || !hasSymbol) {
//       this.passwordError =
//         'Password must contain 1 uppercase, 1 lowercase & 1 symbol';
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//       return;
//     }

//     this.isPasswordValid = true;
//   }

//   signup() {
//     /* FLOW UNCHANGED */
//     this.showNotification('Signup successful', 'success');

//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true');
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }

//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer().toString());
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   allowOnlyDigits(event: any) {
//     event.target.value = event.target.value.replace(/[^0-9]/g, '');
//     this.otp = event.target.value;
//   }

//   verifyOtp() {
//     this.otpError = '';

//     if (this.otp.length !== 6) {
//       this.otpError = 'Enter 6 digit OTP';
//       return;
//     }

//     this.showNotification('OTP verified successfully', 'success');
//     setTimeout(() => this.resetToSignup(), 1500);
//   }

//   resetToSignup() {
//     localStorage.clear();
//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.usernameError = '';
//     this.passwordError = '';
//     this.confirmPasswordError = '';
//     this.otpError = '';

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }


































































// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   /* -------- PAGE FLOW (UNCHANGED) -------- */
//   showSignup = true;
//   showOtp = false;

//   /* -------- FIELDS -------- */
//   username = '';
//   password = '';
//   confirmPassword = '';

//   /* -------- ERRORS -------- */
//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';

//   /* -------- OTP -------- */
//   otp = '';
//   timer = signal(60);
//   intervalId: any;

//   /* -------- PASSWORD REGEX (UNCHANGED) -------- */
//   passwordRegex =
//     /^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9]).{1,12}$/;

//   /* ================= USERNAME (REGEX) ================= */
//   onUsernameInput(value: string) {

//     // ✅ allow only letters, space, dot
//     this.username = value.replace(/[^A-Za-z .]/g, '');

//     this.usernameError = '';

//     if (this.username.length > 0 && this.username.length < 3) {
//       this.usernameError = 'Username must be at least 3 characters';
//       return;
//     }

//     if (this.username.length > 30) {
//       this.username = this.username.slice(0, 30);
//       this.usernameError = 'Username maximum 30 characters only';
//       return;
//     }
//   }

//   /* ================= PASSWORD ================= */
//   onPasswordInput() {
//     this.passwordError = '';

//     if (this.password.length > 12) {
//       this.passwordError = 'Password max 12 characters only';
//       return;
//     }

//     if (!this.passwordRegex.test(this.password)) {
//       this.passwordError =
//         'Password must contain 1 uppercase, 1 lowercase & 1 special character';
//     }
//   }

//   /* ================= CONFIRM PASSWORD ================= */
//   onConfirmPasswordInput() {
//     this.confirmPasswordError = '';

//     if (this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//     }
//   }

//   /* ================= SIGNUP ENABLE ================= */
//   isSignupValid(): boolean {
//     return (
//       this.username.length >= 3 &&
//       this.username.length <= 30 &&
//       this.passwordRegex.test(this.password) &&
//       this.password === this.confirmPassword
//     );
//   }

//   signup() {
//     if (!this.isSignupValid()) return;

//     this.showSignup = false;
//     this.showOtp = true;
//     this.startOtpTimer();
//   }

//   /* ================= OTP ================= */
//   ngOnInit() {}

//   startOtpTimer() {
//     this.timer.set(60);

//     this.intervalId = setInterval(() => {
//       this.timer.update(v => v - 1);

//       if (this.timer() === 0) {
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   verifyOtp() {
//     if (!/^\d{6}$/.test(this.otp)) {
//       alert('Enter valid 6 digit OTP');
//       return;
//     }

//     if (this.timer() === 0) {
//       alert('OTP expired');
//       return;
//     }

//     alert('OTP verified successfully ✅');
//   }

//   ngOnDestroy() {
//     if (this.intervalId) {
//       clearInterval(this.intervalId);
//     }
//   }
// }





























































































































// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common'; //NG VAR
// import { FormsModule } from '@angular/forms'; //2wayB

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   showSignup = true;
//   showOtp = false;

//   username = '';
//   password = '';
//   confirmPassword = '';

//   otp = '';
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;

//   showToast = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';

//   isUsernameValid = false;
//   isPasswordValid = false; //Signup  enable/disable logic

//   /* SEP */
//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';
//   otpError = '';

//   ngOnInit() {
//     const isOtpActive = localStorage.getItem('otpActive');//Bowser refersh otp state save
//     const savedTime = localStorage.getItem('otpTime');//read data in lcl lang

//     if (isOtpActive === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime);
//       this.startTimer();
//     }
//   }

//   ngOnDestroy() {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }

//   showNotification(msg: string, type: 'success' | 'error') {
//     this.toastMessage = msg;
//     this.toastType = type;
//     this.showToast = true;
//     setTimeout(() => this.showToast = false, 3000);
//   }

  
//   validateUsername(value: string) {
//     this.isUsernameValid = false;
//     this.usernameError = '';

//     if (value.length > 30) {
//       this.usernameError = 'Username must be max 30 characters';
//       return;
//     }

//     for (let ch of value) {
//       const code = ch.charCodeAt(0);
//       const isUpper = code >= 65 && code <= 90;
//       const isLower = code >= 97 && code <= 122;
//       const isSpace = ch === ' ';

//       if (!(isUpper || isLower || isSpace)) {
//         this.usernameError = 'Only alphabets and spaces allowed';
//         return;
//       }
//     }

//     if (value.length > 0) {
//       this.isUsernameValid = true;
//     }
//   }

  
//   validatePassword() {
//     this.isPasswordValid = false;
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     if (this.password.length !== 12) {
//       this.passwordError = 'Password must be exactly 12 characters';
//       return;
//     }

//     let hasUpper = false;
//     let hasLower = false;
//     let hasSymbol = false;

//     for (let ch of this.password) {
//       const code = ch.charCodeAt(0);
//       if (code >= 65 && code <= 90) hasUpper = true;
//       else if (code >= 97 && code <= 122) hasLower = true;
//       else hasSymbol = true;
//     }

//     if (!hasUpper || !hasLower || !hasSymbol) {
//       this.passwordError =
//         'Password must contain 1 uppercase, 1 lowercase & 1 symbol';
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//       return;
//     }

//     this.isPasswordValid = true;
//   }

//   signup() {
    
//     this.showNotification('Signup successful', 'success');

//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true');//refresh
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }
// //to rem dup time
//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer().toString());
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   allowOnlyDigits(event: any) {
//     event.target.value = event.target.value.replace(/[^0-9]/g, '');
//     this.otp = event.target.value;
//   }

//   verifyOtp() {
//     this.otpError = '';//R error

//     if (this.otp.length !== 6) {
//       this.otpError = 'Enter 6 digit OTP';
//       return;
//     }

//     this.showNotification('OTP verified successfully', 'success');
//     setTimeout(() => this.resetToSignup(), 1500);
//   }

//   resetToSignup() {
//     localStorage.clear();
//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.usernameError = '';
//     this.passwordError = '';
//     this.confirmPasswordError = '';
//     this.otpError = '';

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }




















































































































































// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   showSignup = true;
//   showOtp = false;

//   username = '';
//   password = '';
//   confirmPassword = '';

//   otp = '';
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;

//   showToast = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';

//   isUsernameValid = false;
//   isPasswordValid = false;

//   /* ---------- NEW ERROR VARIABLES ---------- */
//   usernameError = '';
//   passwordError = '';
//   confirmPasswordError = '';

//   ngOnInit() {
//     const isOtpActive = localStorage.getItem('otpActive');
//     const savedTime = localStorage.getItem('otpTime');

//     if (isOtpActive === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime);
//       this.startTimer();
//     }
//   }

//   ngOnDestroy() {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }

//   showNotification(msg: string, type: 'success' | 'error') {
//     this.toastMessage = msg;
//     this.toastType = type;
//     this.showToast = true;
//     setTimeout(() => this.showToast = false, 3000);
//   }

//   /* ---------- USERNAME VALIDATION ---------- */
//   validateUsername(value: string) {
//     this.isUsernameValid = false;
//     this.usernameError = '';

//     if (!value) {
//       this.usernameError = 'Username is required';
//       return;
//     }

//     if (value.length > 30) {
//       this.usernameError = 'Username must be max 30 characters';
//       return;
//     }

//     for (let ch of value) {
//       const code = ch.charCodeAt(0);
//       const isUpper = code >= 65 && code <= 90;
//       const isLower = code >= 97 && code <= 122;
//       const isSpace = ch === ' ';

//       if (!(isUpper || isLower || isSpace)) {
//         this.usernameError = 'Only alphabets and spaces allowed';
//         return;
//       }
//     }

//     this.isUsernameValid = true;
//   }

//   /* ---------- PASSWORD VALIDATION ---------- */
//   validatePassword() {
//     this.isPasswordValid = false;
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     if (this.password.length !== 12) {
//       this.passwordError = 'Password must be exactly 12 characters';
//       return;
//     }

//     let hasUpper = false;
//     let hasLower = false;
//     let hasSymbol = false;

//     for (let ch of this.password) {
//       const code = ch.charCodeAt(0);

//       if (code >= 65 && code <= 90) hasUpper = true;
//       else if (code >= 97 && code <= 122) hasLower = true;
//       else hasSymbol = true;
//     }

//     if (!hasUpper || !hasLower || !hasSymbol) {
//       this.passwordError =
//         'Password must contain 1 uppercase, 1 lowercase & 1 symbol';
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.confirmPasswordError = 'Passwords do not match';
//       return;
//     }

//     this.isPasswordValid = true;
//   }

//   signup() {
//     this.showNotification('Signup successful', 'success');

//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true');
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }

//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer().toString());
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   allowOnlyDigits(event: any) {
//     event.target.value = event.target.value.replace(/[^0-9]/g, '');
//     this.otp = event.target.value;
//   }

//   verifyOtp() {
//     if (this.otp.length !== 6) {
//       this.showNotification('Enter 6 digit OTP', 'error');
//       return;
//     }

//     this.showNotification('OTP verified successfully', 'success');
//     setTimeout(() => this.resetToSignup(), 1500);
//   }

//   resetToSignup() {
//     localStorage.clear();
//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.usernameError = '';
//     this.passwordError = '';
//     this.confirmPasswordError = '';

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }


































































































































// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   showSignup = true;
//   showOtp = false;

//   username = '';
//   password = '';
//   confirmPassword = '';

//   otp = '';
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;

//   showToast = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success';

//   isUsernameValid = false;
//   isPasswordValid = false;

//   ngOnInit() {
//     const isOtpActive = localStorage.getItem('otpActive');
//     const savedTime = localStorage.getItem('otpTime');

//     if (isOtpActive === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime);
//       this.startTimer();
//     }
//   }

//   ngOnDestroy() {
//     if (this.intervalId) clearInterval(this.intervalId);
//   }

//   showNotification(msg: string, type: 'success' | 'error') {
//     this.toastMessage = msg;
//     this.toastType = type;
//     this.showToast = true;
//     setTimeout(() => this.showToast = false, 3000);
//   }

//   /* ---------- USERNAME VALIDATION ---------- */
//   validateUsername(value: string) {
//     this.isUsernameValid = true;

//     if (!value || value.length > 20) {
//       this.isUsernameValid = false;
//       return;
//     }

//     for (let ch of value) {
//       const code = ch.charCodeAt(0);
//       const isUpper = code >= 65 && code <= 90;
//       const isLower = code >= 97 && code <= 122;
//       const isSpace = ch === ' ';

//       if (!(isUpper || isLower || isSpace)) {
//         this.isUsernameValid = false;
//         this.showNotification('Only alphabets allowed in username', 'error');
//         return;
//       }
//     }
//   }

//   /* ---------- PASSWORD VALIDATION ---------- */
//   validatePassword() {
//     this.isPasswordValid = true;

//     if (this.password.length !== 12) {
//       this.isPasswordValid = false;
//       return;
//     }

//     let hasUpper = false;
//     let hasLower = false;
//     let hasNumber = false;
//     let hasSymbol = false;

//     for (let ch of this.password) {
//       const code = ch.charCodeAt(0);
//       if (code >= 65 && code <= 90) hasUpper = true;
//       else if (code >= 97 && code <= 122) hasLower = true;
//       else if (code >= 48 && code <= 57) hasNumber = true;
//       else hasSymbol = true;
//     }

//     if (!hasUpper || !hasLower || !hasNumber || !hasSymbol) {
//       this.isPasswordValid = false;
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.isPasswordValid = false;
//     }
//   }

//   signup() {
//     this.showNotification('Signup successful', 'success');

//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     localStorage.setItem('otpActive', 'true');
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }

//   startTimer() {
//     if (this.intervalId) clearInterval(this.intervalId);

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer().toString());
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   allowOnlyDigits(event: any) {
//     event.target.value = event.target.value.replace(/[^0-9]/g, '');
//     this.otp = event.target.value;
//   }

//   verifyOtp() {
//     if (this.otp.length !== 6) {
//       this.showNotification('Enter 6 digit OTP', 'error');
//       return;
//     }

//     this.showNotification('OTP verified successfully', 'success');
//     setTimeout(() => this.resetToSignup(), 1500);
//   }

//   resetToSignup() {
//     localStorage.clear();
//     this.showSignup = true;
//     this.showOtp = false;

//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';
//     this.otp = '';

//     this.isUsernameValid = false;
//     this.isPasswordValid = false;

//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) clearInterval(this.intervalId);
//   }
// }














































































































































// import { Component, OnInit, OnDestroy,signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class AppComponent implements OnInit, OnDestroy {

//   showSignup = true;
//   showOtp = false;

//   username = '';
//   password = '';
//   confirmPassword = ''; //decla
  
  
  

//   otp = '';
//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any; //to return set interval
  

//   showToast = false;
//   toastMessage = '';
//   toastType: 'success' | 'error' = 'success'
  
//   ngOnInit() {
//     const isOtpActive = localStorage.getItem('otpActive');
//     const savedTime = localStorage.getItem('otpTime');

//     if (isOtpActive === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime);
//       this.startTimer();
//     } 
//   }

//   ngOnDestroy() {
//     if (this.intervalId) {
//       clearInterval(this.intervalId);
//     }
//   }

//   showNotification(msg: string, type: 'success' | 'error') {
//     this.toastMessage = msg;
//     this.toastType = type;
//     this.showToast = true;

//     setTimeout(() => {
//       this.showToast = false;
//     }, 3000);
//   }

//   isValidUsername(name: string): boolean {
//     if (!name) return false;

//     for (let ch of name) {
//       if (
//         (ch >= '0' && ch <= '9') ||
//         ch === ' ' ||
//         ch === '.'
//       ) {
//         return false;
//       }
//     }
//     return true;
//   }

//   isValidPassword(pwd: string): boolean {
//     if (!pwd || pwd.length > 20) return false;

//     let hasUpper = false;
//     let hasLower = false;
//     let hasSymbol = false;
//     for (let ch of pwd) {
//       if (ch >= 'A' && ch <= 'Z') hasUpper = true;
//       else if (ch >= 'a' && ch <= 'z') hasLower = true;
//       else hasSymbol = true;
//     }

//     return hasUpper && hasLower && hasSymbol;
//   }

//   signup() {

//     if (!this.isValidUsername(this.username)) {
//       this.showNotification('Username: only alphabets allowed','error');
      
//       return;
//     }

//     if (!this.isValidPassword(this.password)) {
//       this.showNotification('Password must have upper, lower & symbol (max 12)', 'error');
//       return;
//     }

//     if (this.password !== this.confirmPassword) {
//       this.showNotification('Password mismatch', 'error');
//       return;
//     }

//     this.showNotification('Signup successful', 'success');

//     this.showSignup = false;
//     this.showOtp = true;

//     this.timer.set(60);
    
//     localStorage.setItem('otpActive', 'true');
//     localStorage.setItem('otpTime', '60');

//     this.startTimer();
//   }

  
//   startTimer() {
//     if (this.intervalId) {
//       clearInterval(this.intervalId);
//     }

//     this.intervalId = setInterval(() => {
//       if (this.timer() > 0) {
//         this.timer.update(v => v - 1);
//         localStorage.setItem('otpTime', this.timer.toString());
//       } else {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//         this.resetToSignup();
//       }
//     }, 1000);
//   }
//   allowOnlyDigits(event: any) {
//     event.target.value = event.target.value.replace(/[^0-9]/g, '');
//     this.otp = event.target.value;
//   }
  
//   verifyOtp() {
//     if (this.otp.length !== 6) {
//       this.showNotification('Enter 6 digit OTP', 'error');
//       return;
//     }

//     this.showNotification('OTP verified successfully', 'success');

//     setTimeout(() => {
//       this.resetToSignup();
//     }, 1500);
//   }

  
//   resetToSignup() {
//     localStorage.removeItem('otpActive');
//     localStorage.removeItem('otpTime');

//     this.showSignup = true;
//     this.showOtp = false;
//     this.username = '';
//     this.password = '';
//     this.confirmPassword = '';

//     this.otp = '';
//     this.timer.set(60);
//     this.otpExpired.set(false);

//     if (this.intervalId) {
//       clearInterval(this.intervalId);
//     }
//   }
// }


























































































































// import { Component, OnInit, OnDestroy, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']
// })
// export class App implements OnInit, OnDestroy {
//   showSignup = true;
//   showOtp = false;
//   username = '';
//   password = '';
//   confirmPassword = '';
//   otpValue = '';

//   timer = signal(60);
//   otpExpired = signal(false);
//   intervalId: any;
//   resendCount = 0;

//   toastMsg = '';
//   showToast = false;

//   ngOnInit() {
//     const signedUp = localStorage.getItem('signedUp'); //retrieve old val
//     const savedTime = localStorage.getItem('otpTime');

//     if (signedUp === 'true' && savedTime) {
//       this.showSignup = false;
//       this.showOtp = true;
//       this.timer.set(+savedTime); //str to num
//       this.startTimer();
//     } else {
//       this.resetToSignup();
//     }
//   }

//   ngOnDestroy() {
//     clearInterval(this.intervalId);
//   }

  

//   isValidUsername(name: string): boolean {
//     if (!name) return false;
//     for (let c of name) {
//       if (
//         !(c >= 'A' && c <= 'Z') &&
//         !(c >= 'a' && c <= 'z')
//       ) return false;
//     }
//     return true;
//   }

//   isValidPassword(pwd: string): boolean {
//     if (pwd.length > 12) return false;

//     let upper = false, lower = false, symbol = false;

//     for (let c of pwd) {
//       if (c >= 'A' && c <= 'Z') upper = true;
//       else if (c >= 'a' && c <= 'z') lower = true;
//       else symbol = true;
//     }
//     return upper && lower && symbol;
//   }

//   isValidOtp(otp: string): boolean {
//     if (otp.length !== 6) return false;
//     for (let c of otp) {
//       if (c < '0' || c > '9') return false;
//     }
//     return true;
//   }

//   allowOnlyDigits(e: any) {
//     let result = '';
//     for (let c of e.target.value) {
//       if (c >= '0' && c <= '9') result += c;
//     }
//     e.target.value = result;
//     this.otpValue = result;
//   }

  

//   onSignupClick() {
//     if (!this.isValidUsername(this.username))
//       return this.notify('Username must contain only letters');

//     if (!this.isValidPassword(this.password))
//       return this.notify('Password must have Upper, Lower & Symbol (max 12)');

//     if (this.password !== this.confirmPassword)
//       return this.notify('Password mismatch');

//     localStorage.setItem('signedUp', 'true');
//     this.showSignup = false;
//     this.showOtp = true;
//     this.startTimer();
//   }

//   startTimer() {
//     this.otpExpired.set(false);
//     this.timer.set(60);

//     clearInterval(this.intervalId);
//     this.intervalId = setInterval(() => {
//       this.timer.update(v => v - 1);
//       localStorage.setItem('otpTime', this.timer().toString());

//       if (this.timer() === 0) {
//         this.otpExpired.set(true);
//         clearInterval(this.intervalId);
//       }
//     }, 1000);
//   }

//   verifyOtp() {
//     if (this.otpExpired())
//       return this.notify('OTP expired');

//     if (!this.isValidOtp(this.otpValue))
//       return this.notify('OTP must be 6 digits');

//     this.notify('OTP verified successfully');
//     this.resetToSignup();
//   }

//   resendOtp() {
//     this.resendCount++;
//     if (this.resendCount > 1) {
//       this.notify('Resend limit reached');
//       this.resetToSignup();
//       return;
//     }
//     this.startTimer();
//   }

//   resetToSignup() {
//     localStorage.clear();
//     this.showSignup = true;
//     this.showOtp = false;
//     this.username = this.password = this.confirmPassword = this.otpValue = '';
//     this.resendCount = 0;
//   }

//   notify(msg: string) {
//     this.toastMsg  = msg;
//     this.showToast = true;
//     setTimeout(() => this.showToast = false, 2500);
//   }
// }
