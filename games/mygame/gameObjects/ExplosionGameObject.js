class ExplosionGameObject extends GameObject{
    constructor(r = 0, g = 0, b = 0, size = 10, number = 10){
        super("Explosion", ["Particle"], "background")

        this.addComponent(new ParticleSystem(), {
            startParticles: new UniformDistribution(number, number), //number of particles
            particleVelocity: new UniformDistribution(2, 2),
            particleLifetime: new UniformDistribution(0.5, 0.625),
            particleSize: new UniformDistribution(size, size),
            particleColor: new UniformColorDistribution(r, g, b, r, g, b) //range of colors, rgb rgb
            //particleColor: new UniformColorDistribution(255, 128, 114, 255, 192, 185) //range of colors, rgb rgb
        })
    }
}