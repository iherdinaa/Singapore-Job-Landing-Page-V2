export function Footer() {
  return (
    <footer className="bg-slate-900 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <img 
              src="https://files.ajobthing.com/assets/landing/a-job-thing-with-tagline.png" 
              alt="AJobThing Logo" 
              className="h-10 w-auto mb-4 mx-auto md:mx-0 brightness-0 invert opacity-80"
            />
            <p className="text-slate-400 text-sm max-w-xs">
              Helping employers connect with top talent across Malaysia and Singapore.
            </p>
          </div>
          
          <div className="flex space-x-6 text-sm text-slate-400">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Contact Us</a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} AJobThing. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
