import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { ClientData, RoutineState } from '../types';

/**
 * Genera y guarda un PDF con la rutina del cliente
 * @param clientData Datos del cliente
 * @param routineState Estado de la rutina
 * @param fichaElement Elemento HTML que contiene la ficha
 */
export const generateAndSavePDF = async (
  clientData: ClientData,
  routineState: RoutineState,
  fichaElement: HTMLElement
): Promise<void> => {
  if (!fichaElement) {
    throw new Error('El elemento de la ficha no está disponible');
  }

  try {
    // Crear canvas del elemento HTML
    const canvas = await html2canvas(fichaElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#fff',
      logging: false
    });

    if (!canvas) {
      throw new Error('No se pudo generar el canvas de la ficha');
    }

    // Convertir canvas a imagen
    const imgData = canvas.toDataURL('image/png');
    if (!imgData || !imgData.startsWith('data:image')) {
      throw new Error('Error al convertir la imagen');
    }

    // Crear documento PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    
    // Calcular altura de la imagen manteniendo aspecto
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let position = 0;

    // Agregar primera imagen
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    
    // Calcular posición para siguiente página si es necesario
    let heightRemaining = imgHeight - pageHeight;

    // Agregar páginas adicionales si la imagen es más alta que una página
    while (heightRemaining > 0) {
      position = heightRemaining - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightRemaining -= pageHeight;
    }

    // Generar nombre del archivo
    const nombreCliente = clientData.nombre?.trim() || 'Rutina_Bunker_Xtreme';
    const timestamp = new Date().getTime();
    const fileName = `${nombreCliente}_${timestamp}.pdf`;

    // Convertir PDF a base64
    const pdfData = pdf.output('datauristring');
    const base64Data = pdfData.split(',')[1];

    if (!base64Data) {
      throw new Error('Error al codificar el PDF en base64');
    }

    // Guardar en el almacenamiento del dispositivo
    const result = await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Documents,
      recursive: true,
    });

    if (!result || !result.uri) {
      throw new Error('Error al guardar el archivo PDF');
    }

    // Compartir el archivo
    await Share.share({
      title: 'Rutina Bunker Xtreme',
      text: `Rutina de ${clientData.nombre || 'cliente'}`,
      url: result.uri,
      dialogTitle: 'Compartir Rutina en PDF',
    });

  } catch (error) {
    console.error('Error generando PDF:', error);
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
    throw new Error(`Error al generar el PDF: ${errorMessage}`);
  }
};
