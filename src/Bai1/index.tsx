import axios from "axios";
import {useEffect, useState} from "react";

interface QuocGia {
  flags: {
    png: string;
  };
  name: {
    common: string;
  };
  population: number;
  region: string;
}

const Bai1 = () => {
  const [danhSachQuocGia, setDanhSachQuocGia] = useState<QuocGia[]>([]);
  const [tenQuocGia, setTenQuocGia] = useState("");
  const getData = async () => {
    const duLieu = await axios.get(
      `https://restcountries.com/v3.1/all?fields=name,flags,population,region`
    );
    setDanhSachQuocGia(duLieu?.data ?? []);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <input
        onChange={(e) => {
          if (!e.target.value.trim()) {
            getData();
          } else setTenQuocGia(e.target.value.trim());
        }}
      />
      <button
        onClick={() => {
          if (!tenQuocGia.trim()) {
            getData();
          } else
            setDanhSachQuocGia(
              danhSachQuocGia.filter((item) =>
                item.name.common
                  .toUpperCase()
                  ?.includes(tenQuocGia.trim().toUpperCase())
              )
            );
        }}
      >
        Tìm kiếm
      </button>
      {danhSachQuocGia.map((item) => (
        <div>
          <img width={70} height={50} alt="" src={item.flags.png} />
          <div>{item.name.common}</div>
        </div>
      ))}
    </div>
  );
};

export default Bai1;
