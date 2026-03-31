import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../ui/Button';
import useFetch from '../../hooks/useFetch';

const EleveForm = ({ onSubmit, defaultValues, loading }) => {
  const { data: classes } = useFetch('/classes');
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  const field = (label, name, type = 'text', rules = {}, options = {}) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {type === 'select' ? (
        <select {...register(name, rules)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">-- Choisir --</option>
          {options.items?.map((item) => (
            <option key={item.id} value={item.id}>{item.nom}</option>
          ))}
        </select>
      ) : (
        <input type={type} {...register(name, rules)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
      )}
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field('Prénom', 'prenom', 'text', { required: 'Prénom requis' })}
        {field('Nom', 'nom', 'text', { required: 'Nom requis' })}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Date de naissance', 'date_naissance', 'date', { required: 'Date requise' })}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
          <select {...register('genre', { required: 'Genre requis' })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">-- Choisir --</option>
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
          {errors.genre && <p className="text-red-500 text-xs mt-1">{errors.genre.message}</p>}
        </div>
      </div>
      {field('Classe', 'classe_id', 'select', { required: 'Classe requise' }, { items: classes?.data || [] })}
      <div className="grid grid-cols-2 gap-4">
        {field('Nom du père', 'nom_pere')}
        {field('Téléphone père', 'tel_pere', 'tel')}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Nom de la mère', 'nom_mere')}
        {field('Téléphone mère', 'tel_mere', 'tel')}
      </div>
      {field('Adresse', 'adresse')}

      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" loading={loading}>
          {defaultValues ? 'Mettre à jour' : 'Enregistrer'}
        </Button>
      </div>
    </form>
  );
};

export default EleveForm;