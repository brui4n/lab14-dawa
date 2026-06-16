'use client';

import React, { useState } from 'react';
import { personalInfo } from '@/lib/data';

export default function ContactPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        
        // Simular envío de formulario
        setTimeout(() => {
            setName('');
            setEmail('');
            setMessage('');
            setStatus('success');
        }, 1000);
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">Contacto</h1>
            <p className="text-lg text-gray-600 text-center mb-12">
                ¿Tienes algún proyecto en mente o te gustaría charlar? Envíame un mensaje.
            </p>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Información de contacto */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Información de Contacto</h2>
                    <p className="text-gray-600">
                        Siéntete libre de escribirme por correo electrónico o conectar a través de mis redes sociales profesionales.
                    </p>
                    
                    <div className="space-y-4">
                        <div>
                            <span className="block text-sm font-semibold text-gray-500 uppercase">Email</span>
                            <a 
                                href={`mailto:${personalInfo.email}`} 
                                className="text-blue-600 hover:underline text-lg font-medium"
                            >
                                {personalInfo.email}
                            </a>
                        </div>
                        
                        <div>
                            <span className="block text-sm font-semibold text-gray-500 uppercase">LinkedIn</span>
                            <a 
                                href={personalInfo.linkedin} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-blue-600 hover:underline text-lg font-medium"
                            >
                                Conectar en LinkedIn
                            </a>
                        </div>

                        <div>
                            <span className="block text-sm font-semibold text-gray-500 uppercase">GitHub</span>
                            <a 
                                href={personalInfo.github} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-blue-600 hover:underline text-lg font-medium"
                            >
                                github.com/tuusuario
                            </a>
                        </div>
                    </div>
                </div>

                {/* Formulario */}
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Nombre
                            </label>
                            <input
                                type="text"
                                id="name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                                placeholder="Tu nombre"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Correo Electrónico
                            </label>
                            <input
                                type="email"
                                id="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                                placeholder="correo@ejemplo.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                Mensaje
                            </label>
                            <textarea
                                id="message"
                                rows={4}
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                                placeholder="¿En qué te puedo ayudar?"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition disabled:opacity-50"
                        >
                            {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
                        </button>

                        {status === 'success' && (
                            <p className="text-green-600 text-sm font-medium mt-2 text-center">
                                ¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
