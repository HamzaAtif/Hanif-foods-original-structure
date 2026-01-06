import Navigation from "@/components/Navigation";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-20">
              <div>
                <h1 className="text-minimal text-muted-foreground mb-4">GET IN TOUCH</h1>
                <h2 className="text-4xl md:text-6xl font-light text-architectural mb-12">
                  Contact Hanif Foods
                  <br />
                  For Your Order
                </h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-minimal text-muted-foreground mb-2">EMAIL</h3>
                    <a href="mailto:info@haniffoods.com" className="text-xl hover:text-muted-foreground transition-colors duration-300">
                      info@haniffoods.com
                    </a>
                  </div>

                  <div>
                    <h3 className="text-minimal text-muted-foreground mb-2">PHONE</h3>
                    <a href="tel:+923332187562" className="text-xl hover:text-muted-foreground transition-colors duration-300">
                      +92 333 2187562
                    </a>
                  </div>

                  <div>
                    <h3 className="text-minimal text-muted-foreground mb-2">ADDRESS</h3>
                    <address className="text-xl not-italic">
                      Hanif Foods & Caterers
                      <br />
                      Karachi, Pakistan
                    </address>
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-minimal text-muted-foreground mb-6">ORDER NOW</h3>
                  <div className="space-y-4">
                    <a href="https://wa.me/923332187562" className="block text-xl hover:text-muted-foreground transition-colors duration-300">
                      WhatsApp
                    </a>
                    <a href="tel:+923332187562" className="block text-xl hover:text-muted-foreground transition-colors duration-300">
                      Phone Order
                    </a>
                  </div>
                </div>
                
                <div className="pt-12 border-t border-border">
                  <p className="text-muted-foreground">
                    Order authentic Pakistani cuisine from Hanif Foods & Caterers.
                    We serve delicious biryani, BBQ, karahi, and more with fresh ingredients
                    and traditional recipes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;