import * as ex from 'excalibur'
import { OneWayCollisionComponent } from '../../components/physics/one-way-collision'
import { CollisionGroup } from '../../physics/collision'

export class OneWayPlatform extends ex.Actor {
  constructor(args: ex.ActorOptions) {
    // pull collider-shape keys out of args so the union-typed spread doesn't
    // conflict with the explicit width/height variant below
    const { collider, width, height, radius, color, ...rest } = args
    super({
      ...rest,
      collisionType: ex.CollisionType.Fixed,
      collisionGroup: CollisionGroup.Ground,
      anchor: ex.vec(0, 0),
      height: 16,
    })

    this.addComponent(new OneWayCollisionComponent())
  }
}
