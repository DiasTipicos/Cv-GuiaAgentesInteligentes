import {
  trigger,
  transition,
  style,
  animate,
  query,
  group
} from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [

  transition('* <=> *', [

    /* 
      Fijamos enter y leave en posición absoluta
      para que NO afecten el layout (footer estable)
    */
    query(':enter, :leave', [
      style({
        position: 'absolute',
        inset: 0,
        width: '100%'
      })
    ], { optional: true }),

    group([

      /* Salida */
      query(':leave', [
        animate(
          '300ms ease-in-out',
          style({
            opacity: 0,
            transform: 'translateY(12px)'
          })
        )
      ], { optional: true }),

      /* Entrada */
      query(':enter', [
        style({
          opacity: 0,
          transform: 'translateY(-12px)'
        }),
        animate(
          '300ms ease-in-out',
          style({
            opacity: 1,
            transform: 'translateY(0)'
          })
        )
      ], { optional: true })

    ])
  ])

]);
