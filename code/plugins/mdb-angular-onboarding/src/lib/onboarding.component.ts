import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { fadeInAnimation } from './onboarding.animations';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'mdb-onboarding',
  templateUrl: `onboarding.component.html`,
  styles: [],
  animations: [fadeInAnimation()],
  standalone: false,
  preserveWhitespaces: true,
})
export class MdbOnboardingComponent {
  constructor() {}

  actualIndex = 0;
  stepsLength = 0;
  content = '';
  nextLabel = 'Next';
  prevLabel = 'Back';
  skipLabel = 'Skip';
  finishLabel = 'Finish';
  pauseLabel = 'Pause';
  resumeLabel = 'Resume';
  btnNextClass = 'btn-primary';
  btnPrevClass = 'btn-primary';
  btnSkipClass = 'btn-danger';
  btnFinishClass = 'btn-danger';
  btnPauseClass = 'btn-primary';
  btnResumeClass = 'btn-success';
  customClass: string | string[] = '';
  autoplay = false;
  stepDuration = 0;
  animationState = false;

  protected autoplayPlayingStateLabel = this.pauseLabel;

  get autoplayPlaying(): boolean {
    return this._autoplayPlaying;
  }
  set autoplayPlaying(value: boolean) {
    this._autoplayPlaying = value;
    value === true
      ? (this.autoplayPlayingStateLabel = this.pauseLabel)
      : (this.autoplayPlayingStateLabel = this.resumeLabel);
  }
  private _autoplayPlaying = false;

  @Output() readonly onboardingFirstStep = new EventEmitter<void>();
  @Output() readonly onboardingLastStep = new EventEmitter<void>();
  @Output() readonly onboardingOpen = new EventEmitter<void>();
  @Output() readonly onboardingClose = new EventEmitter<void>();
  @Output() readonly onboardingNext = new EventEmitter<void>();
  @Output() readonly onboardingPrev = new EventEmitter<void>();
  @Output() readonly onboardingPause = new EventEmitter<void>();
  @Output() readonly onboardingResume = new EventEmitter<void>();

  @HostListener('window:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    const { key } = event;
    const isKeyEscape = key === 'Escape';

    if (isKeyEscape) {
      this.stopOnboarding();
    }

    switch (key) {
      case 'Esc':
        this.stopOnboarding();
        break;
      case 'ArrowLeft':
        this.prevStep();
        break;
      case 'ArrowRight':
        this.nextStep();
        break;
      case 'End':
        this.goToLastStep();
        break;
      case 'Home':
        this.goToFirstStep();
        break;
    }
  }

  startAnimation(): void {
    this.animationState = true;
  }

  onAnimationDone(): void {
    this.animationState = false;
  }

  nextStep() {
    this.onboardingNext.emit();
  }

  prevStep() {
    this.onboardingPrev.emit();
  }

  goToFirstStep() {
    this.onboardingFirstStep.emit();
  }

  goToLastStep() {
    this.onboardingLastStep.emit();
  }

  toggleAutoplay() {
    if (this.autoplayPlaying) {
      this.onboardingPause.emit();
      return;
    }

    this.onboardingResume.emit();
  }

  stopOnboarding() {
    this.onboardingClose.emit();
  }
}
