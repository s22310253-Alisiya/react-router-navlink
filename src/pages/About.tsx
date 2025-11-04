const About = () => {
  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8 mt-10 flex flex-col md:flex-row items-center gap-8 transition-all duration-300 hover:shadow-2xl">
      {/* Foto Profil */}
      <div className="flex-shrink-0">
        <img
          src=" Alisiyafoto.jpeg" // ganti dengan foto kalian
          alt="Profile"
          className="w-40 h-40 object-cover rounded-full ring-4 ring-blue-500 shadow-md hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Info dan Deskripsi */}
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-blue-700 mb-2">Alisiya Putri Mantouw</h2>
        <p className="text-gray-600 mb-1"><span className="font-semibold text-gray-800">NIM:</span> 123456789</p>
        <p className="text-gray-600 mb-4"><span className="font-semibold text-gray-800">Jurusan:</span> Sistem 
        informasi</p>
        <h3 className="text-xl font-semibold text-blue-600 mb-2">About Me</h3>
        <p className="text-gray-700 leading-relaxed">
          Saya ketertarikan pada dunia teknologi dan pengembangan web.
          Saya senang belajar hal-hal baru, terutama dalam desain antarmuka pengguna dan pemrograman
          front-end menggunakan React.
        </p>
      </div>
    </div>
  );
};

export default About;
