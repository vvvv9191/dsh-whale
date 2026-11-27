import { mountWhale } from './whale.mjs';

window.__ModuleLoader__.load({
  id: 'dsh-whale',
  factory() {
    return {
      inject: ['remote', 'remote.account'],
      apply(ctx) {
        ctx.effect(() => mountWhale(ctx), 'dsh-whale: mount little whale');
      },
    };
  },
});
