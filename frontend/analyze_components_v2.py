#!/usr/bin/env python3
import os
import re
from pathlib import Path
from typing import Set, Dict, List, Tuple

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

def find_exported_components(file_path: str) -> Set[str]:
    """Trouve tous les composants exportés dans un fichier."""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Erreur lors de la lecture de {file_path}: {e}")
        return set()
    
    exported_components = set()
    
    # Pattern pour les exports nommés
    named_export_pattern = r'export\s+(?:const|function|class)\s+(\w+)'
    matches = re.findall(named_export_pattern, content)
    exported_components.update(matches)
    
    # Pattern pour les exports par défaut
    default_export_pattern = r'export\s+default\s+(?:function\s+)?(\w+)'
    matches = re.findall(default_export_pattern, content)
    exported_components.update(matches)
    
    # Pattern pour les exports avec alias
    alias_export_pattern = r'export\s+{\s*(\w+)(?:\s+as\s+\w+)?\s*}'
    matches = re.findall(alias_export_pattern, content)
    exported_components.update(matches)
    
    return exported_components

def find_component_imports_and_usage(file_path: str) -> Tuple[Set[str], Set[str]]:
    """Trouve les imports et l'utilisation de composants dans un fichier."""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Erreur lors de la lecture de {file_path}: {e}")
        return set(), set()
    
    imports = set()
    usage = set()
    
    # Pattern pour les imports de composants
    import_patterns = [
        r'import\s+(\w+)\s+from\s+[\'"][^\'"]*[\'"]',
        r'import\s*{\s*([^}]+)\s*}\s+from\s+[\'"][^\'"]*[\'"]',
        r'import\s*\(\s*(\w+)\s*\)\s+from\s+[\'"][^\'"]*[\'"]'
    ]
    
    for pattern in import_patterns:
        matches = re.findall(pattern, content)
        for match in matches:
            if ',' in match:
                # Pour les imports avec destructuring
                components = [comp.strip() for comp in match.split(',')]
                imports.update(components)
            else:
                imports.add(match.strip())
    
    # Pattern pour les composants JSX (plus sophistiqué)
    jsx_pattern = r'<(\w+)[\s>]'
    matches = re.findall(jsx_pattern, content)
    
    for match in matches:
        # Ignore les éléments HTML natifs
        html_elements = {
            'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a', 'img', 
            'button', 'input', 'form', 'ul', 'li', 'nav', 'header', 'footer', 
            'main', 'section', 'article', 'aside', 'table', 'tr', 'td', 'th', 
            'thead', 'tbody', 'tfoot', 'caption', 'colgroup', 'col', 'br', 'hr',
            'meta', 'link', 'script', 'style', 'title', 'head', 'body', 'html',
            'label', 'select', 'option', 'textarea', 'fieldset', 'legend', 'ol',
            'dl', 'dt', 'dd', 'blockquote', 'pre', 'code', 'em', 'strong', 'b',
            'i', 'u', 's', 'small', 'big', 'sub', 'sup', 'mark', 'del', 'ins',
            'cite', 'q', 'abbr', 'acronym', 'dfn', 'kbd', 'samp', 'var', 'time',
            'address', 'figure', 'figcaption', 'details', 'summary', 'dialog',
            'menu', 'menuitem', 'slot', 'template', 'picture', 'source', 'track',
            'embed', 'object', 'param', 'video', 'audio', 'canvas', 'svg', 'path',
            'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'g', 'text',
            'tspan', 'defs', 'clipPath', 'mask', 'filter', 'feGaussianBlur',
            'feOffset', 'feMerge', 'feMergeNode', 'feColorMatrix', 'feComponentTransfer',
            'feFuncR', 'feFuncG', 'feFuncB', 'feFuncA', 'feComposite', 'feBlend',
            'feImage', 'feDisplacementMap', 'feTurbulence', 'feMorphology',
            'feConvolveMatrix', 'feDiffuseLighting', 'feSpecularLighting',
            'feDistantLight', 'fePointLight', 'feSpotLight', 'feFlood', 'feTile',
            'feDropShadow', 'animate', 'animateTransform', 'animateMotion',
            'set', 'mpath', 'use', 'symbol', 'marker', 'pattern', 'linearGradient',
            'radialGradient', 'stop', 'foreignObject', 'switch', 'textPath',
            'tref', 'altGlyph', 'altGlyphDef', 'altGlyphItem', 'glyphRef',
            'glyph', 'missingGlyph', 'hkern', 'vkern', 'font', 'fontFace',
            'fontFaceSrc', 'fontFaceUri', 'fontFaceFormat', 'fontFaceName',
            'definitionSrc', 'cursor', 'a', 'animateColor', 'colorProfile'
        }
        
        if match not in html_elements and (match[0].isupper() or match in imports):
            usage.add(match)
    
    return imports, usage

def analyze_components_detailed():
    """Analyse détaillée de l'utilisation de tous les composants."""
    src_dir = "src"
    
    # Trouve tous les fichiers .tsx
    all_files = find_all_tsx_files(src_dir)
    component_files = [f for f in all_files if 'components' in f]
    other_files = [f for f in all_files if 'components' not in f]
    
    print(f"Analyse détaillée des composants")
    print(f"Nombre total de fichiers .tsx: {len(all_files)}")
    print(f"Fichiers de composants: {len(component_files)}")
    print(f"Autres fichiers: {len(other_files)}")
    
    # Analyse des composants exportés
    all_exported_components = {}
    for file_path in component_files:
        exported = find_exported_components(file_path)
        for comp in exported:
            all_exported_components[comp] = file_path
    
    print(f"\nComposants exportés ({len(all_exported_components)}):")
    for name, path in sorted(all_exported_components.items()):
        print(f"  - {name}: {path}")
    
    # Analyse de l'utilisation
    all_imports = set()
    all_usage = set()
    
    for file_path in all_files:
        imports, usage = find_component_imports_and_usage(file_path)
        all_imports.update(imports)
        all_usage.update(usage)
    
    print(f"\nComposants importés ({len(all_imports)}):")
    for imp in sorted(all_imports):
        print(f"  - {imp}")
    
    print(f"\nComposants utilisés dans JSX ({len(all_usage)}):")
    for comp in sorted(all_usage):
        print(f"  - {comp}")
    
    # Trouve les composants non utilisés
    unused_components = set(all_exported_components.keys()) - all_usage - all_imports
    
    print(f"\nComposants potentiellement non utilisés ({len(unused_components)}):")
    for comp in sorted(unused_components):
        print(f"  - {comp}: {all_exported_components[comp]}")
    
    # Analyse par catégorie
    shadcn_components = {k: v for k, v in all_exported_components.items() if 'shadcn' in v}
    custom_components = {k: v for k, v in all_exported_components.items() if 'shadcn' not in v}
    
    unused_shadcn = set(shadcn_components.keys()) - all_usage - all_imports
    unused_custom = set(custom_components.keys()) - all_usage - all_imports
    
    print(f"\nComposants Shadcn non utilisés ({len(unused_shadcn)}):")
    for comp in sorted(unused_shadcn):
        print(f"  - {comp}: {shadcn_components[comp]}")
    
    print(f"\nComposants personnalisés non utilisés ({len(unused_custom)}):")
    for comp in sorted(unused_custom):
        print(f"  - {comp}: {custom_components[comp]}")
    
    return unused_components, all_exported_components

if __name__ == "__main__":
    analyze_components_detailed() 