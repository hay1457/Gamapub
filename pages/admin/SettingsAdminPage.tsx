
import React, { useState, useEffect } from 'react';
import { useData } from '../../hooks/useData';
import { Settings } from '../../types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

const SettingsAdminPage: React.FC = () => {
  const { settings, saveSettings } = useData();
  const [currentSettings, setCurrentSettings] = useState<Settings | null>(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setCurrentSettings(settings);
  }, [settings]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentSettings(prev => prev ? { ...prev, [name]: value } : null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentSettings) {
      setIsSaving(true);
      await saveSettings(currentSettings);
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000); // Hide message after 3 seconds
    }
  };

  if (!currentSettings) {
    return <div>Chargement des réglages...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Réglages du Site</h1>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Informations Générales</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="whatsappNumber">Numéro WhatsApp</Label>
              <Input
                id="whatsappNumber"
                name="whatsappNumber"
                value={currentSettings.whatsappNumber}
                onChange={handleChange}
              />
               <p className="text-sm text-gray-500 mt-1">Inclure le code pays, ex: +212600000000</p>
            </div>
            
             <div>
              <Label htmlFor="adminUser">Nom d'utilisateur Admin</Label>
              <Input
                id="adminUser"
                name="adminUser"
                value={currentSettings.adminUser}
                onChange={handleChange}
              />
            </div>
             <div>
              <Label htmlFor="adminPass">Nouveau mot de passe Admin</Label>
              <Input
                id="adminPass"
                name="adminPass"
                type="password"
                placeholder="Laisser vide pour ne pas changer"
                onChange={handleChange}
              />
               <p className="text-sm text-gray-500 mt-1">Le mot de passe sera haché par le backend.</p>
            </div>
            
            <div className="flex items-center justify-end pt-4">
                {saved && <p className="text-sm text-green-600 mr-4">Enregistré !</p>}
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? 'Enregistrement...' : 'Enregistrer les réglages'}
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsAdminPage;
