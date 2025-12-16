import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import {
  combineLatest,
  concatMap,
  delay,
  exhaustMap,
  forkJoin,
  fromEvent,
  interval,
  map,
  mergeMap,
  Observable,
  of,
  scan,
  switchMap,
  takeUntil,
  takeWhile,
  tap,
  zip,
} from 'rxjs';

@Component({
  selector: 'app-rxjs',
  templateUrl: './rxjs.component.html',
  styleUrl: './rxjs.component.scss',
  standalone: false,
})
export class RxjsComponent implements AfterViewInit {
  @ViewChild('buttonFromEvent') buttonFromEvent!: ElementRef;
  @ViewChild('buttonSwitchMap') buttonSwitchMap!: ElementRef;
  @ViewChild('buttonExhaustMap') buttonExhaustMap!: ElementRef;
  @ViewChild('buttonMergeMap') buttonMergeMap!: ElementRef;
  @ViewChild('buttonConcatMap') buttonConcatMap!: ElementRef;
  @ViewChild('buttoncombineLatest1') buttoncombineLatest1!: ElementRef;
  @ViewChild('buttoncombineLatest2') buttoncombineLatest2!: ElementRef;
  @ViewChild('inputZip1') inputZip1!: ElementRef;
  @ViewChild('inputZip2') inputZip2!: ElementRef;
  @ViewChild('inputZip3') inputZip3!: ElementRef;
  @ViewChild('inputZip4') inputZip4!: ElementRef;
  protected clicksFromEvent$!: Observable<any>;
  protected clicksSwitchMap$!: Observable<any>;
  protected clicksExhaustMap$!: Observable<any>;
  protected clicksMergeMap$!: Observable<any>;
  protected clicksConcatMap$!: Observable<any>;
  protected progressBarPrecentIntervalSwitchMap: any = null;
  protected progressBarPrecentSwitchMap = 0;
  protected progressBarPrecentIntervalExhaustMap: any = null;
  protected progressBarPrecentExhaustMap = 0;
  protected numOfRequestsConcatMap = 0;
  protected combineLatest$!: Observable<any>;
  protected combineLatestFirstSource = false;
  protected combineLatestSecondtSource = false;
  protected zip$!: Observable<any>;
  protected forkJoin$!: Observable<any>;
  private forkJoinDealy1 = 10000;
  protected forkJoinValue1 = '';
  protected forkJoinValue1$ = of('Wartość 1').pipe(
    tap(() => {
      this.progressBarPrecentForkJoin1 = 0;
      clearInterval(this.progressBarPrecentForkJoin1);
      this.progressBarPrecentIntervalForkJoin1 = setInterval(
        () => this.progressBarPrecentForkJoin1++,
        this.forkJoinDealy1 / 100
      );
    }),
    delay(this.forkJoinDealy1),
    tap((v) => {
      this.forkJoinValue1 = v;
      clearInterval(this.progressBarPrecentIntervalForkJoin1);
    })
  );
  private forkJoinDealy2 = 5000;
  protected forkJoinValue2 = '';
  protected forkJoinValue2$ = of('Wartość 2').pipe(
    tap(() => {
      this.progressBarPrecentForkJoin2 = 0;
      clearInterval(this.progressBarPrecentForkJoin2);
      this.progressBarPrecentIntervalForkJoin2 = setInterval(
        () => this.progressBarPrecentForkJoin2++,
        this.forkJoinDealy2 / 100
      );
    }),
    delay(this.forkJoinDealy2),
    tap((v) => {
      this.forkJoinValue2 = v;
      clearInterval(this.progressBarPrecentIntervalForkJoin2);
    })
  );
  protected progressBarPrecentIntervalForkJoin1: any = null;
  protected progressBarPrecentForkJoin1 = 0;
  protected progressBarPrecentIntervalForkJoin2: any = null;
  protected progressBarPrecentForkJoin2 = 0;

  public ngAfterViewInit(): void {
    // fromEvent
    this.clicksFromEvent$ = fromEvent(
      this.buttonFromEvent?.nativeElement,
      'click'
    ).pipe(map(() => 'Klieknięto'));

    // switchMap
    const delayMsSwitchMap = 5000;
    this.clicksSwitchMap$ = fromEvent(
      this.buttonSwitchMap?.nativeElement,
      'click'
    ).pipe(
      tap(() => {
        this.progressBarPrecentSwitchMap = 0;
        clearInterval(this.progressBarPrecentIntervalSwitchMap);
        this.progressBarPrecentIntervalSwitchMap = setInterval(
          () => this.progressBarPrecentSwitchMap++,
          delayMsSwitchMap / 100
        );
      }),
      switchMap(() =>
        of('').pipe(
          delay(delayMsSwitchMap),
          tap(() => clearInterval(this.progressBarPrecentIntervalSwitchMap))
        )
      )
    );

    // exhaustMap
    const delayMsExhaustMap = 5000;
    this.clicksExhaustMap$ = fromEvent(
      this.buttonExhaustMap?.nativeElement,
      'click'
    ).pipe(
      tap(() => {
        if (!this.progressBarPrecentIntervalExhaustMap) {
          this.progressBarPrecentIntervalExhaustMap = setInterval(
            () => this.progressBarPrecentExhaustMap++,
            delayMsExhaustMap / 100
          );
        } else if (this.progressBarPrecentExhaustMap === 100) {
          this.progressBarPrecentExhaustMap = 0;
          this.progressBarPrecentIntervalExhaustMap = setInterval(
            () => this.progressBarPrecentExhaustMap++,
            delayMsExhaustMap / 100
          );
        }
      }),
      exhaustMap(() =>
        of('').pipe(
          delay(delayMsExhaustMap),
          tap(() => clearInterval(this.progressBarPrecentIntervalExhaustMap))
        )
      )
    );

    // mergeMap
    const intervalMergeMap$ = interval(1000);
    this.clicksMergeMap$ = fromEvent(
      this.buttonMergeMap?.nativeElement,
      'click'
    ).pipe(
      mergeMap(() => intervalMergeMap$),
      scan(
        (akumulator: string, aktualnaWartosc) =>
          `${akumulator}${akumulator ? ',' : ''} ${aktualnaWartosc}`,
        ''
      ),
      takeWhile((v) => v.length < 100)
    );

    // concatMap
    this.clicksConcatMap$ = fromEvent(
      this.buttonConcatMap?.nativeElement,
      'click'
    ).pipe(
      tap(() => this.numOfRequestsConcatMap++),
      concatMap(() => of(Math.floor(Math.random() * 100)).pipe(delay(2000))),
      scan(
        (akumulator: string, aktualnaWartosc) =>
          `${akumulator}${akumulator ? ',' : ''} ${aktualnaWartosc}`,
        ''
      ),
      tap(() => this.numOfRequestsConcatMap--)
    );

    // combineLatest
    this.combineLatest$ = combineLatest([
      fromEvent(this.buttoncombineLatest1?.nativeElement, 'click').pipe(
        tap(() => (this.combineLatestFirstSource = true)),
        map(
          () =>
            `Ostatnia wartość z 1 źródła: ${Math.floor(Math.random() * 100)}`
        )
      ),
      fromEvent(this.buttoncombineLatest2?.nativeElement, 'click').pipe(
        tap(() => (this.combineLatestSecondtSource = true)),
        map(
          () =>
            ` Ostatnia wartość z 2 źródła: ${Math.floor(Math.random() * 100)}`
        )
      ),
    ]);

    // zip
    this.zip$ = zip([
      fromEvent(this.inputZip1?.nativeElement, 'input').pipe(
        map((x: any) => x.target.value)
      ),
      fromEvent(this.inputZip2?.nativeElement, 'input').pipe(
        map((x: any) => x.target.value)
      ),
      fromEvent(this.inputZip3?.nativeElement, 'input').pipe(
        map((x: any) => x.target.value)
      ),
      fromEvent(this.inputZip4?.nativeElement, 'input').pipe(
        map((x: any) => x.target.value)
      ),
    ]);
  }

  // forkJoin
  protected forkJoinClick(): void {
    this.forkJoin$ = forkJoin([this.forkJoinValue1$, this.forkJoinValue2$]);
  }
}
