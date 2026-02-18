import { Component, OnInit, OnChanges, DoCheck, 
  AfterContentInit, AfterContentChecked, AfterViewInit, 
  AfterViewChecked, OnDestroy, SimpleChanges } 
  from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css'
})
export class WelcomeComponent implements
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy {

  userName: string = '';
  userNameEntered: boolean = false;

  constructor(private router: Router) {
    console.log('constructor() — компонент создан');
  }

  // Методы жизненного цикла
  ngOnChanges(changes: SimpleChanges) { console.log('ngOnChanges() - изменение входных свойств @Input(): ', changes); }
  ngOnInit() { console.log('ngOnInit() — инициализация компонента'); }
  ngDoCheck() { console.log('ngDoCheck() — проверка изменений'); }
  ngAfterContentInit() { console.log('ngAfterContentInit() - вставка контента <ng-content>'); }
  ngAfterContentChecked() { console.log('ngAfterContentChecked() - проверка изменений контента, вставленного в <ng-content>'); }
  ngAfterViewInit() { console.log('ngAfterViewInit() - инициализация представления и дочерних представлений'); }
  ngAfterViewChecked() { console.log('ngAfterViewChecked() - проверка изменений представления и его дочерних компонентов'); }
  ngOnDestroy() { console.log('ngOnDestroy() - удаление компонента'); }

  // Функционал приветствия
  sayHello() {
    if (this.userName.trim()) {
      this.userNameEntered = true;
      console.log(`Привет, ${this.userName}!`);
    } else {
      alert('Пожалуйста, введите свое имя!');
    }
  }

  // Переход на страницу "О себе"
  goToAbout() {
    this.router.navigate(['/about']);
  }
}