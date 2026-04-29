import { supabase } from '../supabaseClient'

export default function WhatsAppButton() {
  const handleClick = async (e) => {
    e.preventDefault()
    
    // Save to Supabase
    try {
      await supabase
        .from('contacts')
        .insert([{
          first_name: 'WhatsApp',
          last_name: 'Direct',
          email: '',
          phone: '',
          service: 'Direct WhatsApp',
          message: 'Client contacted via WhatsApp floating button'
        }])
    } catch (error) {
      console.error('Supabase error:', error)
    }
    
    // Open WhatsApp
    window.open(
      "https://wa.me/212666571808?text=Hello%2C%20I'm%20interested%20in%20your%20services!",
      '_blank'
    )
  }

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-[#84cc16] rounded-full flex items-center justify-center shadow-lg hover:bg-[#65a30d] hover:scale-110 transition-all duration-300"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="white" 
        className="w-7 h-7"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L.057 23.882l6.186-1.448A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.722.871.938-3.63-.235-.373A9.818 9.818 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
      </svg>
    </button>
  );
}
