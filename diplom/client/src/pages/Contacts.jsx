// client/src/pages/Contacts.jsx
import React from 'react';

export default function Contacts() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-12">
      <div className="flex items-center space-x-4">
        <div className="w-20 h-20 flex items-center justify-center text-xl">
          <img src="/src/assets/images/telephone.svg" alt="#" />
        </div>
        <h1 className="text-3xl font-black text-indigo-950">Контакты</h1>
      </div>

      <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8 pt-4">
        <div className="space-y-1">
          <h3 className="text-ms font-bold text-gray-600 tracking-wider">Сотрудничество с блогерами</h3>
          <p className="text-sm font-bold text-gray-400">+ 7 916 633-83-31</p>
        </div>
        <div className="space-y-1">
          <h3 className="text-ms font-bold text-gray-600 tracking-wider">Для предложений</h3>
          <p className="text-sm font-bold text-gray-400">+ 7 916 633-83-31</p>
        </div>
        <div className="space-y-1">
          <h3 className="text-ms font-bold text-gray-600 tracking-wider">Работа в YouMi</h3>
          <p className="text-sm font-bold text-gray-400">+ 7 916 633-83-31</p>
        </div>
        <div className="space-y-1">
          <h3 className="text-ms font-bold text-gray-600 tracking-wider">Сотрудничество со специалистами</h3>
          <p className="text-sm font-bold text-gray-400">+ 7 916 633-83-31</p>
        </div>
      </div>
    </div>
  );
}