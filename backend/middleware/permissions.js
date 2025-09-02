const permissions = {
  admin: {
    companies: ['create', 'read', 'update', 'delete'],
    licenses: ['create', 'read', 'update', 'delete'],
    users: ['create', 'read', 'update', 'delete'],
    dashboard: ['read']
  },
  gestor: {
    companies: ['create', 'read', 'update'],
    licenses: ['create', 'read', 'update'],
    users: ['read'],
    dashboard: ['read']
  },
  usuario: {
    companies: ['read'],
    licenses: ['read'],
    users: [],
    dashboard: ['read']
  }
};

const checkPermission = (resource, action) => {
  return (req, res, next) => {
    const userProfile = req.user.perfil;
    
    if (!permissions[userProfile]) {
      return res.status(403).json({ error: 'Perfil não reconhecido' });
    }
    
    const userPermissions = permissions[userProfile][resource];
    
    if (!userPermissions || !userPermissions.includes(action)) {
      return res.status(403).json({ error: 'Acesso negado' });
    }
    
    next();
  };
};

module.exports = { checkPermission, permissions };