import axios from "axios";
import {useEffect, useState} from "react";

interface Phim {
  Poster: string;
  Title: string;
  Type: string;
  Year: string;
  imdbID: string;
}

const Bai3 = () => {
  const [danhSachPhim, setDanhSachPhim] = useState<Phim[]>([]);
  const [tenPhim, setTenPhim] = useState<string>("");
  const getData = async () => {
    const duLieu = await axios.get(
      `https://www.omdbapi.com/?apikey=thewdb&s=${tenPhim}`
    );
    setDanhSachPhim(duLieu?.data?.Search ?? []);
  };

  return (
    <div>
      <h1>Bài 3</h1>
      <input onChange={(e) => setTenPhim(e.target.value.trim())} />
      <button
        onClick={() => {
          if (tenPhim) {
            getData();
          }
        }}
      >
        Tìm kiếm
      </button>
      {danhSachPhim.map((item) => (
        <div>
          <img alt="" width={100} height={150} src={item.Poster} />
          <div>{item.Title}</div>
        </div>
      ))}
    </div>
  );
};
export default Bai3;
