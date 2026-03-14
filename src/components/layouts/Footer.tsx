import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-krona text-primary mb-4">PronoSport</h3>
                        <p className="font-poppins text-sm text-gray-400">
                            Vos meilleurs pronostics sportifs commencent ici !
                        </p>
                    </div>
                    <div>
                        <h4 className="font-poppins font-semibold mb-4">Compétitions</h4>
                        <ul className="space-y-2 font-poppins text-sm text-gray-400">
                            <li>Top Football Européen</li>
                            <li>Ligue Europa</li>
                            <li>Ligue Conférence</li>
                            <li>Première Ligue</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-poppins font-semibold mb-4">Sports</h4>
                        <ul className="space-y-2 font-poppins text-sm text-gray-400">
                            <li>Football</li>
                            <li>Basketball</li>
                            <li>Tennis</li>
                            <li>Hockey</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-poppins font-semibold mb-4">Légal</h4>
                        <ul className="space-y-2 font-poppins text-sm text-gray-400">
                            <li>Mentions légales</li>
                            <li>CGU</li>
                            <li>Politique de confidentialité</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-4 text-center font-poppins text-sm text-gray-400">
                    © 2026 Dnipro. Tous droits réservés.
                </div>
            </div>
        </footer>
    );
};

export default Footer;