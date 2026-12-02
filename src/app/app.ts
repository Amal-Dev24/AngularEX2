import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  styleUrls: ['./app.scss', './responsive.scss'],
  templateUrl: './app.html',
})
export class App {
  images: string[] = [

    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg",
    "8.jpg",
    "9.jpg",
    "10.jpg",
    "11.jpg",
    "12.jpg"
  ];
  popup: HTMLElement | null = null;
  popupImgEle !: HTMLImageElement;
  currentImgIndex: number = 0;

  openPopup(popupEle: HTMLElement, popupImg: HTMLImageElement, currentImg: HTMLImageElement) {
    this.popup = popupEle;
    this.popupImgEle = popupImg;
    this.currentImgIndex = Number(currentImg.getAttribute('data-index'));
    console.log(popupImg, currentImg);
    popupEle.classList.add("active");
    setTimeout(function () {
      popupEle.classList.add("show");
    }, 100);


    this.updateImg(currentImg.src)
  };

  closePopup() {
    this.popup?.classList.remove("show");
    setTimeout(() => {
      this.popup?.classList.remove("active");
    }, 100);

  };

  notClose(e: Event) {
    e.stopPropagation();
  }

  updateImg(src: string) {

    this.popupImgEle.src = src;

  }

  nextImg() {

    this.currentImgIndex = ++this.currentImgIndex % this.images.length;

    let newImg = this.images[this.currentImgIndex],
      newSrc = `assets/images/${newImg}`;
    this.popupImgEle.src = newSrc;

  }

  prevImg() {

    this.currentImgIndex = (--this.currentImgIndex + this.images.length) % this.images.length;

    let newImg = this.images[this.currentImgIndex],
      newSrc = `assets/images/${newImg}`;
    this.popupImgEle.src = newSrc;

  }

  changeImg(index: number) {

    this.currentImgIndex = index;
    let newImg = this.images[this.currentImgIndex],
      newSrc = `assets/images/${newImg}`;
    this.updateImg(newSrc)
  }

}
