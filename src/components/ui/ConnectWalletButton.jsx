import { formatAddress, useWallet } from '../../context/WalletContext';

function ConnectWalletButton({
  className = 'btn',
  label = 'Connect',
  connectedLabel,
  icon: Icon,
  onClick,
}) {
  const { account, isConnected, isConnecting, connectWallet, disconnectWallet } = useWallet();

  const handleClick = async () => {
    if (isConnected) {
      disconnectWallet();
      return;
    }

    const connected = await connectWallet();
    if (connected && onClick) {
      onClick();
    }
  };

  const buttonLabel = isConnecting
    ? 'Connecting...'
    : isConnected
      ? connectedLabel || formatAddress(account)
      : label;

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      disabled={isConnecting}
      title={isConnected ? 'Click to disconnect' : 'Connect MetaMask wallet'}
    >
      {Icon && <Icon className="mr-2" />}
      {buttonLabel}
    </button>
  );
}

export default ConnectWalletButton;
