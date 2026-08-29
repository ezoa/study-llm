import mobileMenuItems from "@/data/mobileMenuItems";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTranslations } from 'next-intl';

const ProSidebarContent = () => {
  const t = useTranslations('common');
  const path = usePathname();

  const isParentActive = (children, currentPath) => {
    return children?.some((child) => {
      if (child.path === currentPath) return true;
      if (child.subMenu) return isParentActive(child.subMenu, currentPath);
      return false;
    });
  };

  const renderMenuItem = (item, index) => {
    if (!item.subMenu) {
      return (
        <MenuItem
          key={index}
          component={
            <Link
              className={item.path === path ? "active" : ""}
              href={item.path}
            />
          }
        >
          {t(item.label)}
        </MenuItem>
      );
    }

    return (
      <SubMenu
        key={index}
        className={isParentActive(item.subMenu, path) ? "active" : ""}
        label={t(item.label)}
      >
        {item.subMenu.map((subItem, subIndex) =>
          subItem.subMenu ? (
            <SubMenu
              key={subIndex}
              label={t(subItem.label)}
              className={isParentActive(subItem.subMenu, path) ? "active" : ""}
            >
              {subItem.subMenu.map((nestedItem, nestedIndex) => (
                <MenuItem
                  key={nestedIndex}
                  component={
                    <Link
                      className={nestedItem.path === path ? "active" : ""}
                      href={nestedItem.path}
                    />
                  }
                >
                  {t(nestedItem.label)}
                </MenuItem>
              ))}
            </SubMenu>
          ) : (
            <MenuItem
              key={subIndex}
              component={
                <Link
                  className={subItem.path === path ? "active" : ""}
                  href={subItem.path}
                />
              }
            >
              {t(subItem.label)}
            </MenuItem>
          )
        )}
      </SubMenu>
    );
  };

  return (
    <Sidebar width="100%" backgroundColor="#fff" className="my-custom-class">
      <Menu>
        {mobileMenuItems.map((item, index) => renderMenuItem(item, index))}
      </Menu>
    </Sidebar>
  );
};

export default ProSidebarContent;
