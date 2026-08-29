#!/usr/bin/env python3
import os
import re
from pathlib import Path
from typing import Set, Dict, List

def find_all_tsx_files(directory: str) -> List[str]:
    """Trouve tous les fichiers .tsx dans le répertoire donné."""
    tsx_files = []
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith('.tsx'):
                tsx_files.append(os.path.join(root, file))
    return tsx_files

def extract_component_name_from_file(file_path: str) -> str:
    """Extrait le nom du composant à partir du nom du fichier."""
    filename = os.path.basename(file_path)
    # Enlève l'extension .tsx
    name = filename.replace('.tsx', '')
    # Convertit en PascalCase si nécessaire
    if '-' in name:
        name = ''.join(word.capitalize() for word in name.split('-'))
    return name

def find_component_imports(content: str) -> Set[str]:
    """Trouve tous les imports de composants dans le contenu."""
    imports = set()
    
    # Pattern pour les imports de composants
    patterns = [
        r'import\s+(\w+)\s+from\s+[\'"][^\'"]*[\'"]',
        r'import\s*{\s*([^}]+)\s*}\s+from\s+[\'"][^\'"]*[\'"]',
        r'import\s*\(\s*(\w+)\s*\)\s+from\s+[\'"][^\'"]*[\'"]'
    ]
    
    for pattern in patterns:
        matches = re.findall(pattern, content)
        for match in matches:
            if ',' in match:
                # Pour les imports avec destructuring
                components = [comp.strip() for comp in match.split(',')]
                imports.update(components)
            else:
                imports.add(match.strip())
    
    return imports

def find_component_usage(content: str) -> Set[str]:
    """Trouve l'utilisation de composants dans le JSX."""
    usage = set()
    
    # Pattern pour les composants JSX
    jsx_pattern = r'<(\w+)[\s>]'
    matches = re.findall(jsx_pattern, content)
    
    for match in matches:
        # Ignore les éléments HTML natifs
        if not match[0].isupper() and match not in ['div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a', 'img', 'button', 'input', 'form', 'ul', 'li', 'nav', 'header', 'footer', 'main', 'section', 'article', 'aside']:
            usage.add(match)
        elif match[0].isupper():
            usage.add(match)
    
    return usage

def analyze_components():
    """Analyse l'utilisation de tous les composants."""
    src_dir = "src"
    
    # Trouve tous les fichiers .tsx
    all_files = find_all_tsx_files(src_dir)
    
    # Sépare les fichiers de composants des autres fichiers
    component_files = [f for f in all_files if 'components' in f]
    other_files = [f for f in all_files if 'components' not in f]
    
    print(f"Nombre total de fichiers .tsx: {len(all_files)}")
    print(f"Fichiers de composants: {len(component_files)}")
    print(f"Autres fichiers: {len(other_files)}")
    
    # Crée un dictionnaire des composants disponibles
    available_components = {}
    for file_path in component_files:
        component_name = extract_component_name_from_file(file_path)
        available_components[component_name] = file_path
    
    print(f"\nComposants disponibles ({len(available_components)}):")
    for name, path in sorted(available_components.items()):
        print(f"  - {name}: {path}")
    
    # Analyse l'utilisation des composants
    used_components = set()
    all_imports = set()
    
    for file_path in all_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
                
                # Trouve les imports
                imports = find_component_imports(content)
                all_imports.update(imports)
                
                # Trouve l'utilisation dans le JSX
                usage = find_component_usage(content)
                used_components.update(usage)
                
        except Exception as e:
            print(f"Erreur lors de la lecture de {file_path}: {e}")
    
    print(f"\nComposants utilisés ({len(used_components)}):")
    for comp in sorted(used_components):
        print(f"  - {comp}")
    
    print(f"\nTous les imports trouvés ({len(all_imports)}):")
    for imp in sorted(all_imports):
        print(f"  - {imp}")
    
    # Trouve les composants non utilisés
    unused_components = set(available_components.keys()) - used_components
    
    print(f"\nComposants potentiellement non utilisés ({len(unused_components)}):")
    for comp in sorted(unused_components):
        print(f"  - {comp}: {available_components[comp]}")
    
    return unused_components, available_components

if __name__ == "__main__":
    analyze_components() 