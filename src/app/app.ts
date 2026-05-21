import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('angular-21-tut');
  data = 10
  count = signal(10)

  // computed-signal 
  height = signal(100)
  width = signal(20)
  area = computed(() => this.height() * this.width())
  // area = this.height * this.width
  updateHeight() {
    this.height.set(this.height() + 10)
    // this.area=(this.height() * this.width())

  }


  speed = signal(10)
  color = "black"
  updateSpeed() {
    this.speed.set(this.speed() + 10)
  }

  constructor() {
    effect(() => {
      console.log("this is data", this.data);
      console.log("this is count", this.count);
      if (this.count() == 10) {
        this.count.set(0);

      }
    })

    effect(() => {
      this.speed.set(this.speed() + 10)
      if (this.speed() > 0 && this.speed() < 80) {
        this.color == "green"
      }
      if (this.speed() > 80 && this.speed() < 120) {
        this.color == "orange"
      }
      if (this.speed() > 120) {
        this.color == "red"
      }
    })

  }


  updateData() {
    this.data++
  }

  updateCount() {
    this.count.set(this.count() + 1)
    console.log(this.count)
  }

  // interploation
  name = "aditi"
  email = "aditi@gmail.com"
  disabled = false
  getName() {
    return this.name
  }

  // getCount(a: number, b: number) {
  //   return a + b;
  // }

  // count = 0;

  // getCounter(action: string) {

  //   if (action == "minus") {
  //     this.count > 0 && this.count--
  //   } else {
  //     this.count++
  //   }

  //   // console.log(this.count)
  // }


  // getEvent(eventName: string) {
  //   console.log(eventName)
  //   // console.log(event.target.value)
  // }
}
