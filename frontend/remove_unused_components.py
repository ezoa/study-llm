#!/usr/bin/env python3
import os
import shutil
from pathlib import Path

def remove_unused_components():
    """Supprime les composants non utilisés identifiés par l'analyse."""
    
    # Liste des composants non utilisés avec leurs chemins
    unused_components = [
        "src/components/ui/modals/agency-register-modal.tsx",
        "src/components/ui/modals/default-toast.tsx", 
        "src/components/ui/modals/delete-modal.tsx",
        "src/components/ui/modals/no-active-subscription-modal.tsx",
        "src/app/dashboard/admin/components/AdminForm.tsx",
        "src/app/dashboard/agence/components/form.tsx",
        "src/app/business/dashboard/agents/components/form.tsx",
        "src/app/business/dashboard/reservations/components/form.tsx",
        "src/app/dashboard/commodites/components/form.tsx",
        "src/app/dashboard/offers/components/form.tsx",
        "src/app/dashboard/offer-types/components/form.tsx",
        "src/app/dashboard/owner/components/form.tsx",
        "src/app/dashboard/type-propriete/components/form.tsx",
        "src/app/house/[id]/reservation/components/reservation-created-modal.tsx",
        "src/app/house/[id]/detail/components/visite-created-modal.tsx",
        "src/app/house/[id]/detail/components/visite-exist-modal.tsx",
        "src/app/business/dashboard/visites/components/form.tsx",
        "src/app/business/dashboard/reservations/components/columns.tsx",
        "src/components/layout/ZoneSearch/component.tsx",
        "src/components/layout/HouseComment/index.tsx",
        "src/components/layout/Navbar/index.tsx"
    ]
    
    # Composants à vérifier manuellement avant suppression (peuvent être utilisés dynamiquement)
    components_to_verify = [
        "src/components/layout/Header/index.tsx"  # Contient FluentKeyMultiple20Regular et PhBuildingOfficeBold
    ]
    
    print("Suppression des composants non utilisés...")
    print("=" * 50)
    
    removed_count = 0
    for component_path in unused_components:
        full_path = Path(component_path)
        if full_path.exists():
            try:
                # Créer une sauvegarde avant suppression
                backup_path = full_path.with_suffix('.tsx.backup')
                shutil.copy2(full_path, backup_path)
                
                # Supprimer le fichier
                os.remove(full_path)
                print(f"✓ Supprimé: {component_path}")
                removed_count += 1
                
            except Exception as e:
                print(f"✗ Erreur lors de la suppression de {component_path}: {e}")
        else:
            print(f"⚠ Fichier non trouvé: {component_path}")
    
    print(f"\nComposants supprimés: {removed_count}")
    print(f"Sauvegardes créées avec l'extension .tsx.backup")
    
    print(f"\nComposants à vérifier manuellement:")
    for component_path in components_to_verify:
        print(f"  - {component_path}")
    
    # Vérifier les dossiers vides
    print(f"\nVérification des dossiers vides...")
    check_empty_directories()
    
    return removed_count

def check_empty_directories():
    """Vérifie et supprime les dossiers vides après suppression des composants."""
    src_dir = Path("src")
    
    for root, dirs, files in os.walk(src_dir, topdown=False):
        for dir_name in dirs:
            dir_path = Path(root) / dir_name
            try:
                # Vérifier si le dossier est vide (sauf les fichiers .backup)
                remaining_files = [f for f in dir_path.iterdir() if not f.name.endswith('.backup')]
                if not remaining_files:
                    print(f"✓ Dossier vide supprimé: {dir_path}")
                    shutil.rmtree(dir_path)
            except Exception as e:
                print(f"✗ Erreur lors de la vérification du dossier {dir_path}: {e}")

if __name__ == "__main__":
    remove_unused_components() 