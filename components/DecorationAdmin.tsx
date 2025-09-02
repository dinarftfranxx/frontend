import React from 'react';
import Image from 'next/image';

const Decorations = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#A1D6FF] min-h-screen">
      {/* Tambahkan elemen dekorasi seperti gambar atau ikon */}
      <Image src="/assets/image/pythonb.png" alt="pythonb" width={50} height={50} className="w-[50] absolute bottom-[25px] right-[415px] rotate-79 z-10" />
      <Image src="/assets/image/postgre.png" alt="postgre" width={300} height={300} className="w-[300] absolute top-[-50px] left-[-100px] rotate-[340deg] blur-[2px] " />
      <Image src="/assets/image/golang.png" alt="golang" width={100} height={100} className="w-[100] absolute bottom-[75px] left-[95px] rotate-[345deg] z-10 " />
      <Image src="/assets/image/pythonk.png" alt="pythonk" width={200} height={200} className="w-[200] absolute top-[10px] right-[70px] z-10 " />
      <Image src="/D6FFDC.svg" alt="D6FFDC" width={90} height={90} className="w-[90px] absolute bottom-[10px] right-[400px]" />
      <Image src="/5685BF.svg" alt="5685BF" width={350} height={350} className="w-[350px] h-[350px] absolute top-[-50px] right-0" />
      <Image src="/F1D6FF.svg" alt="F1D6FF" width={350} height={350} className="w-[350px] h-[350px] absolute bottom-[-100px] left-[-10px]" />
    </div>
  );
};

export default Decorations;