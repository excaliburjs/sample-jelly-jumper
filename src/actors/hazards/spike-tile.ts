import * as ex from 'excalibur'
import { DamageComponent } from '../../components/behaviours/damage'
import { CollisionGroup } from '../../physics/collision'

export class SpikeTile extends ex.Actor {
  constructor(args: ex.ActorOptions) {
    // pull collider-shape keys out of args so the union-typed spread doesn't
    // conflict with the explicit width/height variant below
    const { collider, width, height, radius, color, ...rest } = args
    super({
      ...rest,
      name: 'spike',
      anchor: ex.vec(0, 0),
      collisionType: ex.CollisionType.Fixed,
      collisionGroup: CollisionGroup.Ground,
      width: 16,
      height: 16,
    })

    this.addComponent(
      new DamageComponent({ amount: 1, cancelContactOnDamage: false })
    )
  }
}
