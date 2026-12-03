import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {

  formData = {
    title: '',
    name: '',
    email: '',
    message: ''
  };

  isSending = false;
  messageSent = false;
  messageError = false;

  sendEmail() {
    this.isSending = true;
    this.messageError = false;

    emailjs.send(
      'service_pd4m8ym',
      'template_jlfrzft',
      this.formData,
      't0nfPDfWGu1KYR4Cr'
    ).then(
      () => {
        this.isSending = false;
        this.messageSent = true;
      },
      (error) => {
        this.isSending = false;
        this.messageError = true;
        console.error(error);
      }
    );
  }

  resetForm() {
    this.messageSent = false;
    this.messageError = false;
    this.formData = { title: '', name: '', email: '', message: '' };
  }
}
