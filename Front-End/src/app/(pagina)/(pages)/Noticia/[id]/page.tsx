"use client";

import { useEffect, useState } from "react";
import Header from "@/components/optional/header";
import NotFoundError from "@/components/optional/NotFoundError";
import { getNoticiaById } from "../../../../../../api/newsCrud";
import { useParams } from "next/navigation";
import type { noticeType } from "@/types/notice";

export default function Notice() {
  const params = useParams();
  const id = params.id as string;

  const [notice, setNotice] = useState<noticeType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNotice() {
      const data = await getNoticiaById(id);
      setNotice(data);
      setLoading(false);
    }

    fetchNotice();
  }, [id]);

  if (loading) {
    return <div className="text-white p-6">Carregando notícia...</div>;
  }

  if (!notice) {
    return <NotFoundError />;
  }

  return (
    <div className="flex flex-1 flex-col text-white">
      <Header
        titulo={notice.title}
        image_URl={notice.image}
        data={new Date(notice.date).toLocaleDateString()}
        author={notice.author}
      />

      <div className="flex mx-3 md:mx-12 mt-8">
        <div className="flex flex-col w-full justify-between sm:flex-col sm:items-center md:flex-row md:items-stretch">
          <div className="flex flex-col p-5 bg-white/50 backdrop-blur-md rounded-md justify-end w-full">
            {notice.content.map((section: any, index: number) => (
              <div key={index}>
                <h1 className="text-2xl sm:text-3xl md:text-4xl text-blue-900 font-semibold mb-4">
                  {section.title}
                </h1>

                <p className="text-lg sm:text-xl md:text-2xl text-justify mb-5">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comentários */}
      <div className="flex flex-col bg-white/50 backdrop-blur-md rounded-md m-3 p-5 mb-8 md:m-12">
        <div className="flex mb-5">
          <input
            className="bg-white/50 w-full text-black px-4 py-2 border border-white rounded-md focus:outline-none ring-0 placeholder-gray-500"
            placeholder="O que você gostaria de comentar?"
          />
          <button className="font-semibold text-lg border border-white bg-blue-900 hover:bg-blue-800 py-3 px-5 rounded-md ml-3">
            Comentar
          </button>
        </div>

        {[1, 2].map((_, index) => (
          <div key={index} className="flex flex-col space-y-4 mb-5">
            <div className="border border-white mb-4" />

            <div className="flex items-center justify-between space-x-4">
              <h1 className="font-bold text-xl">João Silva</h1>
              <p className="text-gray-300 text-xl">26 de março de 2025</p>
            </div>

            <p className="text-lg px-4 py-2">
              Este é um exemplo de comentário! A tecnologia está transformando
              rapidamente o mercado de trabalho, com a inteligência artificial e
              a automação ganhando cada vez mais espaço nas empresas.
            </p>

            <div className="flex justify-end">
              <button className="bg-red-600 p-2 rounded-md hover:bg-red-500 cursor-pointer">
                Excluir Comentário
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
