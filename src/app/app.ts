import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = 'M. Karthikayini';
  email = 'karthikameenakshisundaram88@gmail.com';
  contact = '+91 9080728113';
  place = 'Chennai';

  qualifications = [
    {
      qualification: 'B.E Computer Science Engineering',
      board: 'Sathyabama Institute of Science and Technology',
      college: 'Sathyabama Institute of Science and Technology, Chennai',
      marks: 'Pursuing'
    },
    {
      qualification: 'HSC',
      board: 'State Board',
      college: 'M.C.T.M. Chidambaram Chettiyar MHSS',
      marks: '74%'
    },
    {
      qualification: 'SSLC',
      board: 'State Board',
      college: 'M.C.T.M. Chidambaram Chettiyar MHSS',
      marks: '76.6%'
    }
  ];
}