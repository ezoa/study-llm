
import { useAgentForm } from "../hooks/useAgentForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Input } from "@/components/ui/shadcn/input";
import { IAgentDto } from "@/types/user";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { AgentFormValues } from "../schemas/form.schema";
import { useDialogService } from "@/store/dialog-service";

interface AgentFormProps {
  data?: IAgentDto;
  title?: string;
  onSubmit: (values: AgentFormValues) => Promise<void>;
  loading?: boolean;
  hideModal?: () => void;
}

export const AgentForm: React.FC<AgentFormProps> = ({ data, title = "Ajouter un agent", onSubmit, loading, hideModal }) => {
  const { form } = useAgentForm(data);
  const { closeDialog } = useDialogService();
  
  const handleSubmit = async (formValues: AgentFormValues) => {
    closeDialog();
    await onSubmit(formValues);
  };

  return (
    <div className="flex flex-col">
      <h3 className="text-lg font-semibold mb-10">{title}</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col gap-6">
          {/* Identité */}
          <section className="bg-gray-50 p-4 rounded-lg flex flex-col gap-4 mt-2 border border-gray-200">
            <h4 className="text-base font-semibold mb-2 text-gray-900">Informations personnelles</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom de famille</FormLabel>
                    <FormControl>
                      <Input id="lastName" type="text" {...field} placeholder="Ex: Kouadio" required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prénoms</FormLabel>
                    <FormControl>
                      <Input id="firstName" type="text" {...field} placeholder="Ex: Jean-Paul" required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Téléphone</FormLabel>
                    <FormControl>
                      <Input id="contact" type="tel" {...field} placeholder="Ex: 0700000000" required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input id="email" type="email" {...field} placeholder="Ex: jean@email.com" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Mot de passe - Only for new agents */}
            {!data && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="password">Mot de passe</FormLabel>
                      <FormControl>
                        <Input id="password" {...field} type="password" placeholder="Minimum 8 caractères" required />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="confirmPassword">Confirmer le mot de passe</FormLabel>
                      <FormControl>
                        <Input id="confirmPassword" {...field} type="password" placeholder="Répétez le mot de passe" required />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </section>

          {/* Expérience et spécialisations */}
          <section className="bg-blue-50 p-4 rounded-lg flex flex-col gap-4 mt-2 border border-blue-200">
            <h4 className="text-base font-semibold mb-2 text-blue-900">Informations professionnelles</h4>
            <div className="grid grid-cols-1 gap-4">
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expérience</FormLabel>
                    <FormControl>
                      <Textarea 
                        id="experience" 
                        {...field} 
                        rows={3}
                        placeholder="Décrivez l'expérience de l'agent dans l'immobilier..."
                        className="resize-none"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="specializations"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Spécialisations</FormLabel>
                    <FormControl>
                      <Input 
                        id="specializations" 
                        {...field} 
                        value={field.value?.join(', ') || ''}
                        onChange={(e) => {
                          const specializations = e.target.value.split(',').map(s => s.trim()).filter(s => s.length > 0);
                          field.onChange(specializations);
                        }}
                        placeholder="Ex: Vente, Location, Promotion (séparées par des virgules)"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>

          <section className="w-full flex flex-row gap-3 mt-8 justify-end">
            <button 
              type="button" 
              className="cursor-pointer text-gray-700 px-6 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-medium" 
              onClick={closeDialog}
            >
              Annuler
            </button>
            <button 
              type="submit" 
              className="cursor-pointer text-white px-6 py-2.5 bg-primary rounded-lg font-semibold hover:bg-primary/90 active:bg-primary/80 transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed" 
              disabled={loading}
            >
              {loading && <LineMdLoadingLoop className="w-4 h-4" />}
              {!loading && "Enregistrer"}
            </button>
          </section>
        </form>
      </Form>
    </div>
  );
}; 